package in.attsoftech.vastra.controller;

import in.attsoftech.vastra.dto.Requests;
import in.attsoftech.vastra.exception.ApiException;
import in.attsoftech.vastra.model.Order;
import in.attsoftech.vastra.model.Product;
import in.attsoftech.vastra.model.StylingAppointment;
import in.attsoftech.vastra.repository.AppointmentRepository;
import in.attsoftech.vastra.repository.OrderRepository;
import in.attsoftech.vastra.repository.ProductRepository;
import in.attsoftech.vastra.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final JwtService jwtService;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final AppointmentRepository appointmentRepository;

    public AdminController(
            JwtService jwtService,
            ProductRepository productRepository,
            OrderRepository orderRepository,
            AppointmentRepository appointmentRepository
    ) {
        this.jwtService = jwtService;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @GetMapping("/config")
    public Map<String, Object> config() {
        return Map.of("configured", jwtService.isConfigured());
    }

    @PostMapping("/login")
    public Map<String, Object> login(@Valid @RequestBody Requests.AdminLoginRequest req) {
        if (!jwtService.isConfigured()) {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "ADMIN_AUTH_NOT_CONFIGURED",
                    "Set ADMIN_PASSWORD (min 6 chars) and JWT_SECRET (min 32 chars) to enable Boutique Ops.");
        }
        if (!jwtService.verifyPassword(req.password())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS", "Incorrect admin password.");
        }
        return Map.of("token", jwtService.issueAdminToken(), "expiresIn", "12h");
    }

    @GetMapping("/overview")
    public Map<String, Object> overview(@RequestHeader(value = "Authorization", required = false) String auth) {
        jwtService.requireAdmin(auth);
        List<Product> products = productRepository.findAll();
        List<Order> orders = orderRepository.findAllByOrderByCreatedAtDesc();
        List<StylingAppointment> appointments = appointmentRepository.findAllByOrderByCreatedAtDesc();

        int grossRevenue = orders.stream()
                .filter(o -> !"cancelled".equalsIgnoreCase(o.getStatus()))
                .mapToInt(Order::getTotalInr)
                .sum();
        int customOrders = (int) orders.stream()
                .filter(o -> o.getTailoringTotalInr() > 0)
                .count();
        int totalStock = products.stream().mapToInt(Product::getTotalStock).sum();

        return Map.of(
                "serverTime", Instant.now().toString(),
                "metrics", Map.of(
                        "orderCount", orders.size(),
                        "grossRevenueInr", grossRevenue,
                        "customTailoredOrders", customOrders,
                        "totalStock", totalStock,
                        "appointmentCount", appointments.size()
                ),
                "products", products,
                "orders", orders,
                "appointments", appointments
        );
    }

    @PatchMapping("/products/{id}/stock")
    public Map<String, Object> updateStock(
            @RequestHeader(value = "Authorization", required = false) String auth,
            @PathVariable String id,
            @Valid @RequestBody Requests.UpdateStockRequest req
    ) {
        jwtService.requireAdmin(auth);
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "PRODUCT_NOT_FOUND", "Product not found."));
        Product.ProductVariant variant = product.getVariants().stream()
                .filter(v -> v.getColor().equals(req.color()))
                .findFirst()
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "VARIANT_NOT_FOUND", "Colorway not found."));
        Product.SizeStock size = variant.getSizes().stream()
                .filter(s -> s.getSize().equals(req.size()))
                .findFirst()
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "SIZE_NOT_FOUND", "Size not found."));
        size.setStock(req.stock());
        productRepository.save(product);
        return Map.of("product", product);
    }

    @PatchMapping("/orders/{id}/status")
    public Map<String, Object> updateOrderStatus(
            @RequestHeader(value = "Authorization", required = false) String auth,
            @PathVariable String id,
            @Valid @RequestBody Requests.UpdateStatusRequest req
    ) {
        jwtService.requireAdmin(auth);
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND", "Order not found."));
        order.setStatus(req.status());
        order.getStatusHistory().add(new Order.StatusEvent(
                req.status(),
                req.note() == null || req.note().isBlank()
                        ? "Status moved to " + req.status().replace("_", " ") + "."
                        : req.note().trim(),
                Instant.now()
        ));
        orderRepository.save(order);
        return Map.of("order", order);
    }

    @PatchMapping("/appointments/{id}/status")
    public Map<String, Object> updateAppointmentStatus(
            @RequestHeader(value = "Authorization", required = false) String auth,
            @PathVariable String id,
            @Valid @RequestBody Requests.UpdateStatusRequest req
    ) {
        jwtService.requireAdmin(auth);
        StylingAppointment appt = appointmentRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "APPOINTMENT_NOT_FOUND", "Appointment not found."));
        appt.setStatus(req.status());
        appointmentRepository.save(appt);
        return Map.of("appointment", appt);
    }
}
