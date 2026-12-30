package in.attsoftech.vastra.dto;

import in.attsoftech.vastra.model.CustomTailoringSpec;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

public final class Requests {

    private Requests() {}

    public record AddCartItemRequest(
            @NotBlank String productSlug,
            @NotBlank String color,
            @NotBlank String size,
            @Min(1) @Max(10) int quantity,
            @Valid CustomTailoringSpec tailoring
    ) {}

    public record UpdateCartItemRequest(
            @Min(0) @Max(10) int quantity
    ) {}

    public record ApplyCouponRequest(
            @NotBlank @Size(min = 2, max = 32) String code
    ) {}

    public record CustomerRequest(
            @NotBlank @Size(min = 2, max = 100) String fullName,
            @NotBlank @Email @Size(max = 160) String email,
            @NotBlank @Size(min = 7, max = 24) String phone,
            @NotBlank @Size(min = 5, max = 200) String addressLine1,
            @Size(max = 200) String addressLine2,
            @NotBlank @Size(min = 2, max = 80) String city,
            @NotBlank @Size(min = 2, max = 80) String state,
            @NotBlank @Size(min = 4, max = 16) String postalCode,
            @Size(min = 2, max = 60) String country
    ) {}

    public record CreateOrderRequest(
            String paymentMethod,
            @NotNull @Valid CustomerRequest customer,
            @Size(max = 300) String notes
    ) {}

    public record CreateAppointmentRequest(
            @NotBlank @Size(min = 2, max = 100) String fullName,
            @NotBlank @Email @Size(max = 160) String email,
            @NotBlank @Size(min = 7, max = 24) String phone,
            @NotBlank String occasionType,
            @NotBlank String preferredMode,
            @NotBlank String preferredDate,
            @Size(max = 400) String notes
    ) {}

    public record AdminLoginRequest(@NotBlank String password) {}

    public record UpdateStockRequest(
            @NotBlank String color,
            @NotBlank String size,
            @Min(0) @Max(500) int stock
    ) {}

    public record UpdateStatusRequest(
            @NotBlank String status,
            @Size(max = 240) String note
    ) {}
}
