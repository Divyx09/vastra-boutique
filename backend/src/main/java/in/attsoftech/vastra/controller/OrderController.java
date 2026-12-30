package in.attsoftech.vastra.controller;

import in.attsoftech.vastra.dto.Requests;
import in.attsoftech.vastra.exception.ApiException;
import in.attsoftech.vastra.model.Order;
import in.attsoftech.vastra.repository.OrderRepository;
import in.attsoftech.vastra.service.OrderService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final OrderRepository orderRepository;

    public OrderController(OrderService orderService, OrderRepository orderRepository) {
        this.orderService = orderService;
        this.orderRepository = orderRepository;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> placeOrder(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            @Valid @RequestBody Requests.CreateOrderRequest body,
            HttpServletResponse response
    ) {
        String sessionId = (headerSessionId != null && headerSessionId.matches("^[a-zA-Z0-9_-]{8,80}$"))
                ? headerSessionId
                : "vb_" + UUID.randomUUID().toString().replace("-", "");
        response.setHeader("x-session-id", sessionId);

        Order order = orderService.placeOrder(sessionId, body);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "order", order,
                "serverTime", Instant.now().toString()
        ));
    }

    @GetMapping("/track")
    public Map<String, Object> trackOrder(
            @RequestParam String orderNumber,
            @RequestParam String email
    ) {
        Order order = orderRepository
                .findByOrderNumberIgnoreCaseAndCustomerEmailIgnoreCase(orderNumber.trim(), email.trim())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "ORDER_NOT_FOUND",
                        "No matching order was found for that order number and email."));
        return Map.of(
                "order", order,
                "serverTime", Instant.now().toString()
        );
    }
}
