package in.attsoftech.vastra.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "carts")
public class Cart {

    @Id
    private String id;

    @Indexed(unique = true)
    private String sessionId;

    private List<CartItem> items = new ArrayList<>();
    private String couponCode;
    private Instant updatedAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public List<CartItem> getItems() { return items; }
    public void setItems(List<CartItem> items) { this.items = items; }
    public String getCouponCode() { return couponCode; }
    public void setCouponCode(String couponCode) { this.couponCode = couponCode; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    public static class CartItem {
        private String itemId;
        private String productId;
        private String productSlug;
        private String sku;
        private String name;
        private String color;
        private String colorHex;
        private String size;
        private String imageUrl;
        private int unitPriceInr;
        private int tailoringFeeInr;
        private int quantity;
        private CustomTailoringSpec tailoring;

        public String getItemId() { return itemId; }
        public void setItemId(String itemId) { this.itemId = itemId; }
        public String getProductId() { return productId; }
        public void setProductId(String productId) { this.productId = productId; }
        public String getProductSlug() { return productSlug; }
        public void setProductSlug(String productSlug) { this.productSlug = productSlug; }
        public String getSku() { return sku; }
        public void setSku(String sku) { this.sku = sku; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getColor() { return color; }
        public void setColor(String color) { this.color = color; }
        public String getColorHex() { return colorHex; }
        public void setColorHex(String colorHex) { this.colorHex = colorHex; }
        public String getSize() { return size; }
        public void setSize(String size) { this.size = size; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
        public int getUnitPriceInr() { return unitPriceInr; }
        public void setUnitPriceInr(int unitPriceInr) { this.unitPriceInr = unitPriceInr; }
        public int getTailoringFeeInr() { return tailoringFeeInr; }
        public void setTailoringFeeInr(int tailoringFeeInr) { this.tailoringFeeInr = tailoringFeeInr; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
        public CustomTailoringSpec getTailoring() { return tailoring; }
        public void setTailoring(CustomTailoringSpec tailoring) { this.tailoring = tailoring; }
    }
}
