package in.attsoftech.vastra.service;

import in.attsoftech.vastra.config.AppProperties;
import in.attsoftech.vastra.dto.CartSummaryDto;
import in.attsoftech.vastra.dto.Requests;
import in.attsoftech.vastra.exception.ApiException;
import in.attsoftech.vastra.model.Cart;
import in.attsoftech.vastra.model.Coupon;
import in.attsoftech.vastra.model.CustomTailoringSpec;
import in.attsoftech.vastra.model.Product;
import in.attsoftech.vastra.repository.CartRepository;
import in.attsoftech.vastra.repository.CouponRepository;
import in.attsoftech.vastra.repository.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final CouponRepository couponRepository;
    private final AppProperties appProperties;

    public CartService(
            CartRepository cartRepository,
            ProductRepository productRepository,
            CouponRepository couponRepository,
            AppProperties appProperties
    ) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.couponRepository = couponRepository;
        this.appProperties = appProperties;
    }

    public Cart getOrCreateCart(String sessionId) {
        return cartRepository.findBySessionId(sessionId).orElseGet(() -> {
            Cart cart = new Cart();
            cart.setSessionId(sessionId);
            return cartRepository.save(cart);
        });
    }

    public int calculateTailoringFee(Product product, CustomTailoringSpec tailoring) {
        if (tailoring == null) return 0;
        int fee = 0;
        if (product.isSupportsCustomBlouse() && "custom_blouse".equalsIgnoreCase(tailoring.getTailoringMode())) {
            fee += appProperties.getCommerce().getCustomBlouseSurchargeInr();
        }
        if (product.isSupportsFallPico() && tailoring.isAddFallPico()) {
            fee += appProperties.getCommerce().getFallPicoSurchargeInr();
        }
        return fee;
    }

    public CartSummaryDto addItem(String sessionId, Requests.AddCartItemRequest req) {
        Product product = productRepository.findBySlug(req.productSlug().toLowerCase())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "PRODUCT_NOT_FOUND", "Garment not found."));

        Product.ProductVariant variant = product.getVariants().stream()
                .filter(v -> v.getColor().equalsIgnoreCase(req.color()))
                .findFirst()
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "VARIANT_NOT_FOUND", "Colorway unavailable."));

        Product.SizeStock sizeStock = variant.getSizes().stream()
                .filter(s -> s.getSize().equalsIgnoreCase(req.size()))
                .findFirst()
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "SIZE_NOT_FOUND", "Size unavailable."));

        if (sizeStock.getStock() <= 0) {
            throw new ApiException(HttpStatus.CONFLICT, "OUT_OF_STOCK", "Selected size is currently sold out.");
        }

        Cart cart = getOrCreateCart(sessionId);
        int tailoringFee = calculateTailoringFee(product, req.tailoring());
        boolean isCustom = req.tailoring() != null
                && ("custom_blouse".equalsIgnoreCase(req.tailoring().getTailoringMode())
                || req.tailoring().isAddFallPico()
                || (req.tailoring().getFitNotes() != null && !req.tailoring().getFitNotes().isBlank()));

        Optional<Cart.CartItem> mergeTarget = isCustom
                ? Optional.empty() // Keep bespoke-tailored items separate so Masterji sees exact per-piece notes
                : cart.getItems().stream()
                        .filter(i -> i.getProductId().equals(product.getId())
                                && i.getColor().equals(variant.getColor())
                                && i.getSize().equals(sizeStock.getSize())
                                && (i.getTailoring() == null || "standard".equalsIgnoreCase(i.getTailoring().getTailoringMode())))
                        .findFirst();

        if (mergeTarget.isPresent()) {
            Cart.CartItem existing = mergeTarget.get();
            int nextQty = existing.getQuantity() + req.quantity();
            if (nextQty > sizeStock.getStock()) {
                throw new ApiException(HttpStatus.CONFLICT, "INSUFFICIENT_STOCK",
                        "Only " + sizeStock.getStock() + " piece(s) left in this weave.");
            }
            existing.setQuantity(nextQty);
            existing.setUnitPriceInr(product.getPriceInr());
        } else {
            if (req.quantity() > sizeStock.getStock()) {
                throw new ApiException(HttpStatus.CONFLICT, "INSUFFICIENT_STOCK",
                        "Only " + sizeStock.getStock() + " piece(s) left in this weave.");
            }
            Cart.CartItem item = new Cart.CartItem();
            item.setItemId(UUID.randomUUID().toString().replace("-", "").substring(0, 12));
            item.setProductId(product.getId());
            item.setProductSlug(product.getSlug());
            item.setSku(product.getSku());
            item.setName(product.getName());
            item.setColor(variant.getColor());
            item.setColorHex(variant.getHex());
            item.setSize(sizeStock.getSize());
            item.setImageUrl(variant.getImageUrl());
            item.setUnitPriceInr(product.getPriceInr());
            item.setTailoringFeeInr(tailoringFee);
            item.setQuantity(req.quantity());
            item.setTailoring(req.tailoring());
            cart.getItems().add(item);
        }

        cart.setUpdatedAt(Instant.now());
        cartRepository.save(cart);
        return buildSummary(cart);
    }

    public CartSummaryDto updateItem(String sessionId, String itemId, int quantity) {
        Cart cart = getOrCreateCart(sessionId);
        Cart.CartItem target = cart.getItems().stream()
                .filter(i -> i.getItemId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "CART_ITEM_NOT_FOUND", "Item not in bag."));

        if (quantity == 0) {
            cart.getItems().removeIf(i -> i.getItemId().equals(itemId));
        } else {
            Product product = productRepository.findById(target.getProductId()).orElse(null);
            int available = findAvailableStock(product, target.getColor(), target.getSize());
            if (quantity > available) {
                throw new ApiException(HttpStatus.CONFLICT, "INSUFFICIENT_STOCK",
                        "Only " + available + " piece(s) available.");
            }
            target.setQuantity(quantity);
        }

        cart.setUpdatedAt(Instant.now());
        cartRepository.save(cart);
        return buildSummary(cart);
    }

    public CartSummaryDto removeItem(String sessionId, String itemId) {
        Cart cart = getOrCreateCart(sessionId);
        cart.getItems().removeIf(i -> i.getItemId().equals(itemId));
        cart.setUpdatedAt(Instant.now());
        cartRepository.save(cart);
        return buildSummary(cart);
    }

    public CartSummaryDto applyCoupon(String sessionId, String rawCode) {
        Cart cart = getOrCreateCart(sessionId);
        CartSummaryDto current = buildSummary(cart);
        if (current.subtotalInr() == 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "EMPTY_CART", "Add a garment before applying a code.");
        }
        String code = rawCode.trim().toUpperCase();
        Coupon coupon = couponRepository.findByCode(code)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "COUPON_NOT_FOUND", "Code " + code + " was not found."));
        int merchandise = current.subtotalInr() + current.tailoringTotalInr();
        if (!coupon.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "COUPON_INACTIVE", "Code " + code + " is inactive.");
        }
        if (merchandise < coupon.getMinOrderInr()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "COUPON_MIN_ORDER",
                    "Add ₹" + (coupon.getMinOrderInr() - merchandise) + " more to apply " + code + ".");
        }
        cart.setCouponCode(code);
        cart.setUpdatedAt(Instant.now());
        cartRepository.save(cart);
        return buildSummary(cart);
    }

    public CartSummaryDto removeCoupon(String sessionId) {
        Cart cart = getOrCreateCart(sessionId);
        cart.setCouponCode(null);
        cart.setUpdatedAt(Instant.now());
        cartRepository.save(cart);
        return buildSummary(cart);
    }

    public CartSummaryDto buildSummary(Cart cart) {
        List<CartSummaryDto.CartLineDto> lines = new ArrayList<>();
        int subtotal = 0;
        int tailoringTotal = 0;
        int itemCount = 0;

        for (Cart.CartItem item : cart.getItems()) {
            Product product = productRepository.findById(item.getProductId()).orElse(null);
            int unitPrice = product != null ? product.getPriceInr() : item.getUnitPriceInr();
            int tailoringFee = product != null ? calculateTailoringFee(product, item.getTailoring()) : item.getTailoringFeeInr();
            int stock = findAvailableStock(product, item.getColor(), item.getSize());
            int lineTotal = (unitPrice + tailoringFee) * item.getQuantity();

            lines.add(new CartSummaryDto.CartLineDto(
                    item.getItemId(),
                    item.getProductId(),
                    item.getProductSlug(),
                    item.getSku(),
                    item.getName(),
                    item.getColor(),
                    item.getColorHex(),
                    item.getSize(),
                    item.getImageUrl(),
                    unitPrice,
                    tailoringFee,
                    item.getQuantity(),
                    lineTotal,
                    stock,
                    stock >= item.getQuantity(),
                    item.getTailoring()
            ));

            subtotal += unitPrice * item.getQuantity();
            tailoringTotal += tailoringFee * item.getQuantity();
            itemCount += item.getQuantity();
        }

        int merchandiseTotal = subtotal + tailoringTotal;
        int discount = 0;
        CartSummaryDto.CouponSummaryDto couponSummary = null;
        String couponWarning = null;

        if (cart.getCouponCode() != null && merchandiseTotal > 0) {
            Optional<Coupon> couponOpt = couponRepository.findByCode(cart.getCouponCode());
            if (couponOpt.isPresent()) {
                Coupon c = couponOpt.get();
                if (!c.isActive()) {
                    couponWarning = "Code " + c.getCode() + " is no longer active.";
                } else if (merchandiseTotal < c.getMinOrderInr()) {
                    couponWarning = "Add ₹" + (c.getMinOrderInr() - merchandiseTotal) + " more for " + c.getCode() + ".";
                } else {
                    discount = "percent".equalsIgnoreCase(c.getDiscountType())
                            ? (int) Math.round(merchandiseTotal * (c.getValue() / 100.0))
                            : c.getValue();
                    if (c.getMaxDiscountInr() != null && discount > c.getMaxDiscountInr()) {
                        discount = c.getMaxDiscountInr();
                    }
                    discount = Math.min(discount, merchandiseTotal);
                    couponSummary = new CartSummaryDto.CouponSummaryDto(
                            c.getCode(), c.getDescription(), c.getDiscountType(), c.getValue());
                }
            }
        }

        int net = Math.max(0, merchandiseTotal - discount);
        int freeThreshold = appProperties.getCommerce().getFreeShippingThresholdInr();
        int shipping = (net == 0 || net >= freeThreshold) ? 0 : appProperties.getCommerce().getStandardShippingInr();
        int total = net + shipping;
        int gstIncluded = (int) Math.round(total - (total / 1.12));
        int remainingFree = Math.max(0, freeThreshold - net);

        return new CartSummaryDto(
                cart.getSessionId(),
                lines,
                itemCount,
                subtotal,
                tailoringTotal,
                discount,
                shipping,
                freeThreshold,
                remainingFree,
                gstIncluded,
                total,
                couponSummary,
                couponWarning,
                Map.of("INR", 1.0, "USD", 1.0 / appProperties.getCommerce().getUsdExchangeRate()),
                Instant.now().toString()
        );
    }

    private int findAvailableStock(Product product, String color, String size) {
        if (product == null) return 0;
        return product.getVariants().stream()
                .filter(v -> v.getColor().equals(color))
                .flatMap(v -> v.getSizes().stream())
                .filter(s -> s.getSize().equals(size))
                .mapToInt(Product.SizeStock::getStock)
                .findFirst()
                .orElse(0);
    }
}
