package in.attsoftech.vastra.service;

import in.attsoftech.vastra.dto.CartSummaryDto;
import in.attsoftech.vastra.dto.Requests;
import in.attsoftech.vastra.exception.ApiException;
import in.attsoftech.vastra.model.Cart;
import in.attsoftech.vastra.model.Coupon;
import in.attsoftech.vastra.model.Order;
import in.attsoftech.vastra.model.Product;
import in.attsoftech.vastra.repository.CartRepository;
import in.attsoftech.vastra.repository.CouponRepository;
import in.attsoftech.vastra.repository.OrderRepository;
import org.springframework.data.mongodb.core.FindAndModifyOptions;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.Year;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private static final SecureRandom RANDOM = new SecureRandom();
    private final CartService cartService;
    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final CouponRepository couponRepository;
    private final MongoTemplate mongoTemplate;

    public OrderService(
            CartService cartService,
            CartRepository cartRepository,
            OrderRepository orderRepository,
            CouponRepository couponRepository,
            MongoTemplate mongoTemplate
    ) {
        this.cartService = cartService;
        this.cartRepository = cartRepository;
        this.orderRepository = orderRepository;
        this.couponRepository = couponRepository;
        this.mongoTemplate = mongoTemplate;
    }

    public Order placeOrder(String sessionId, Requests.CreateOrderRequest req) {
        Cart cart = cartRepository.findBySessionId(sessionId)
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "EMPTY_CART", "Your bag is empty."));
        if (cart.getItems().isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "EMPTY_CART", "Your bag is empty.");
        }

        CartSummaryDto summary = cartService.buildSummary(cart);
        for (CartSummaryDto.CartLineDto line : summary.items()) {
            if (!line.inStock()) {
                throw new ApiException(HttpStatus.CONFLICT, "INSUFFICIENT_STOCK",
                        line.name() + " (" + line.size() + ") only has " + line.availableStock() + " piece(s) left.");
            }
        }

        List<DecrementedStock> decremented = new ArrayList<>();
        try {
            for (CartSummaryDto.CartLineDto line : summary.items()) {
                Query query = new Query(Criteria.where("_id").is(line.productId())
                        .and("variants").elemMatch(
                                Criteria.where("color").is(line.color())
                                        .and("sizes").elemMatch(
                                                Criteria.where("size").is(line.size())
                                                        .and("stock").gte(line.quantity())
                                        )
                        ));
                Update update = new Update()
                        .inc("variants.$[v].sizes.$[s].stock", -line.quantity())
                        .filterArray(Criteria.where("v.color").is(line.color()))
                        .filterArray(Criteria.where("s.size").is(line.size()).and("s.stock").gte(line.quantity()));

                Product updated = mongoTemplate.findAndModify(
                        query, update, FindAndModifyOptions.options().returnNew(true), Product.class);

                if (updated == null) {
                    throw new ApiException(HttpStatus.CONFLICT, "STOCK_RACE_CONFLICT",
                            line.name() + " (" + line.size() + ") just went out of stock.");
                }
                decremented.add(new DecrementedStock(line.productId(), line.color(), line.size(), line.quantity()));
            }
        } catch (RuntimeException ex) {
            // Compensating rollback for standalone MongoDB safety
            for (DecrementedStock d : decremented) {
                Query q = new Query(Criteria.where("_id").is(d.productId()));
                Update u = new Update()
                        .inc("variants.$[v].sizes.$[s].stock", d.qty())
                        .filterArray(Criteria.where("v.color").is(d.color()))
                        .filterArray(Criteria.where("s.size").is(d.size()));
                mongoTemplate.updateFirst(q, u, Product.class);
            }
            throw ex;
        }

        String paymentMethod = ("SANDBOX_DEMO".equalsIgnoreCase(req.paymentMethod())) ? "SANDBOX_DEMO" : "COD";
        Order order = new Order();
        order.setOrderNumber(generateOrderNumber());
        order.setSessionId(sessionId);
        order.setStatus("confirmed");
        order.setPaymentMethod(paymentMethod);

        Order.CustomerInfo customer = new Order.CustomerInfo();
        customer.setFullName(req.customer().fullName().trim());
        customer.setEmail(req.customer().email().trim().toLowerCase());
        customer.setPhone(req.customer().phone().trim());
        customer.setAddressLine1(req.customer().addressLine1().trim());
        customer.setAddressLine2(req.customer().addressLine2());
        customer.setCity(req.customer().city().trim());
        customer.setState(req.customer().state().trim());
        customer.setPostalCode(req.customer().postalCode().trim());
        customer.setCountry(req.customer().country() == null || req.customer().country().isBlank()
                ? "India" : req.customer().country().trim());
        order.setCustomer(customer);

        List<Order.OrderItem> orderItems = summary.items().stream().map(line -> {
            Order.OrderItem oi = new Order.OrderItem();
            oi.setProductId(line.productId());
            oi.setProductSlug(line.productSlug());
            oi.setSku(line.sku());
            oi.setName(line.name());
            oi.setColor(line.color());
            oi.setSize(line.size());
            oi.setImageUrl(line.imageUrl());
            oi.setUnitPriceInr(line.unitPriceInr());
            oi.setTailoringFeeInr(line.tailoringFeeInr());
            oi.setQuantity(line.quantity());
            oi.setLineTotalInr(line.lineTotalInr());
            oi.setTailoring(line.tailoring());
            return oi;
        }).toList();
        order.setItems(orderItems);

        if (summary.coupon() != null) {
            order.setCouponCode(summary.coupon().code());
            couponRepository.findByCode(summary.coupon().code()).ifPresent(c -> {
                c.setUsageCount(c.getUsageCount() + 1);
                couponRepository.save(c);
            });
        }

        order.setSubtotalInr(summary.subtotalInr());
        order.setTailoringTotalInr(summary.tailoringTotalInr());
        order.setDiscountInr(summary.discountInr());
        order.setShippingInr(summary.shippingInr());
        order.setGstIncludedInr(summary.gstIncludedInr());
        order.setTotalInr(summary.totalInr());
        order.setNotes(req.notes());
        order.getStatusHistory().add(new Order.StatusEvent(
                "confirmed",
                summary.tailoringTotalInr() > 0
                        ? "Order confirmed with custom tailoring notes routed to Masterji atelier."
                        : "Order confirmed — ready for silk inspection & dispatch.",
                Instant.now()
        ));

        Order saved = orderRepository.save(order);

        cart.getItems().clear();
        cart.setCouponCode(null);
        cart.setUpdatedAt(Instant.now());
        cartRepository.save(cart);

        return saved;
    }

    private String generateOrderNumber() {
        byte[] bytes = new byte[3];
        RANDOM.nextBytes(bytes);
        StringBuilder hex = new StringBuilder();
        for (byte b : bytes) hex.append(String.format("%02X", b));
        return "VB-" + Year.now().getValue() + "-" + hex;
    }

    private record DecrementedStock(String productId, String color, String size, int qty) {}
}
