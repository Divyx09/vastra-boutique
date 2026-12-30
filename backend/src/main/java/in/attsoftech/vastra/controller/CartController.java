package in.attsoftech.vastra.controller;

import in.attsoftech.vastra.dto.CartSummaryDto;
import in.attsoftech.vastra.dto.Requests;
import in.attsoftech.vastra.service.CartService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public CartSummaryDto getCart(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            HttpServletResponse response
    ) {
        String sessionId = resolveSession(headerSessionId, response);
        return cartService.buildSummary(cartService.getOrCreateCart(sessionId));
    }

    @PostMapping("/items")
    public ResponseEntity<CartSummaryDto> addItem(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            @Valid @RequestBody Requests.AddCartItemRequest body,
            HttpServletResponse response
    ) {
        String sessionId = resolveSession(headerSessionId, response);
        return ResponseEntity.status(HttpStatus.CREATED).body(cartService.addItem(sessionId, body));
    }

    @PatchMapping("/items/{itemId}")
    public CartSummaryDto updateItem(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            @PathVariable String itemId,
            @Valid @RequestBody Requests.UpdateCartItemRequest body,
            HttpServletResponse response
    ) {
        String sessionId = resolveSession(headerSessionId, response);
        return cartService.updateItem(sessionId, itemId, body.quantity());
    }

    @DeleteMapping("/items/{itemId}")
    public CartSummaryDto removeItem(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            @PathVariable String itemId,
            HttpServletResponse response
    ) {
        String sessionId = resolveSession(headerSessionId, response);
        return cartService.removeItem(sessionId, itemId);
    }

    @PostMapping("/coupon")
    public CartSummaryDto applyCoupon(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            @Valid @RequestBody Requests.ApplyCouponRequest body,
            HttpServletResponse response
    ) {
        String sessionId = resolveSession(headerSessionId, response);
        return cartService.applyCoupon(sessionId, body.code());
    }

    @DeleteMapping("/coupon")
    public CartSummaryDto removeCoupon(
            @RequestHeader(value = "x-session-id", required = false) String headerSessionId,
            HttpServletResponse response
    ) {
        String sessionId = resolveSession(headerSessionId, response);
        return cartService.removeCoupon(sessionId);
    }

    private String resolveSession(String header, HttpServletResponse response) {
        if (header != null && header.matches("^[a-zA-Z0-9_-]{8,80}$")) {
            return header;
        }
        String generated = "vb_" + UUID.randomUUID().toString().replace("-", "");
        response.setHeader("x-session-id", generated);
        return generated;
    }
}
