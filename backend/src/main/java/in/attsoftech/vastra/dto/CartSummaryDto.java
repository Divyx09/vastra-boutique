package in.attsoftech.vastra.dto;

import in.attsoftech.vastra.model.CustomTailoringSpec;
import java.util.List;
import java.util.Map;

public record CartSummaryDto(
        String sessionId,
        List<CartLineDto> items,
        int itemCount,
        int subtotalInr,
        int tailoringTotalInr,
        int discountInr,
        int shippingInr,
        int freeShippingThresholdInr,
        int remainingForFreeShippingInr,
        int gstIncludedInr,
        int totalInr,
        CouponSummaryDto coupon,
        String couponWarning,
        Map<String, Double> currencyRates,
        String serverTime
) {
    public record CartLineDto(
            String itemId,
            String productId,
            String productSlug,
            String sku,
            String name,
            String color,
            String colorHex,
            String size,
            String imageUrl,
            int unitPriceInr,
            int tailoringFeeInr,
            int quantity,
            int lineTotalInr,
            int availableStock,
            boolean inStock,
            CustomTailoringSpec tailoring
    ) {}

    public record CouponSummaryDto(
            String code,
            String description,
            String discountType,
            int value
    ) {}
}
