package in.attsoftech.vastra.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "orders")
public class Order {

    @Id
    private String id;

    @Indexed(unique = true)
    private String orderNumber;

    private String sessionId;
    private String status; // confirmed | cutting_tailoring | quality_check | dispatched | delivered | cancelled
    private String paymentMethod; // COD | SANDBOX_DEMO
    private CustomerInfo customer;
    private List<OrderItem> items = new ArrayList<>();
    private String couponCode;
    private int subtotalInr;
    private int tailoringTotalInr;
    private int discountInr;
    private int shippingInr;
    private int gstIncludedInr;
    private int totalInr;
    private String notes;
    private List<StatusEvent> statusHistory = new ArrayList<>();
    private Instant createdAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getOrderNumber() { return orderNumber; }
    public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }
    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
    public CustomerInfo getCustomer() { return customer; }
    public void setCustomer(CustomerInfo customer) { this.customer = customer; }
    public List<OrderItem> getItems() { return items; }
    public void setItems(List<OrderItem> items) { this.items = items; }
    public String getCouponCode() { return couponCode; }
    public void setCouponCode(String couponCode) { this.couponCode = couponCode; }
    public int getSubtotalInr() { return subtotalInr; }
    public void setSubtotalInr(int subtotalInr) { this.subtotalInr = subtotalInr; }
    public int getTailoringTotalInr() { return tailoringTotalInr; }
    public void setTailoringTotalInr(int tailoringTotalInr) { this.tailoringTotalInr = tailoringTotalInr; }
    public int getDiscountInr() { return discountInr; }
    public void setDiscountInr(int discountInr) { this.discountInr = discountInr; }
    public int getShippingInr() { return shippingInr; }
    public void setShippingInr(int shippingInr) { this.shippingInr = shippingInr; }
    public int getGstIncludedInr() { return gstIncludedInr; }
    public void setGstIncludedInr(int gstIncludedInr) { this.gstIncludedInr = gstIncludedInr; }
    public int getTotalInr() { return totalInr; }
    public void setTotalInr(int totalInr) { this.totalInr = totalInr; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public List<StatusEvent> getStatusHistory() { return statusHistory; }
    public void setStatusHistory(List<StatusEvent> statusHistory) { this.statusHistory = statusHistory; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public static class CustomerInfo {
        private String fullName;
        private String email;
        private String phone;
        private String addressLine1;
        private String addressLine2;
        private String city;
        private String state;
        private String postalCode;
        private String country = "India";

        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
        public String getAddressLine1() { return addressLine1; }
        public void setAddressLine1(String addressLine1) { this.addressLine1 = addressLine1; }
        public String getAddressLine2() { return addressLine2; }
        public void setAddressLine2(String addressLine2) { this.addressLine2 = addressLine2; }
        public String getCity() { return city; }
        public void setCity(String city) { this.city = city; }
        public String getState() { return state; }
        public void setState(String state) { this.state = state; }
        public String getPostalCode() { return postalCode; }
        public void setPostalCode(String postalCode) { this.postalCode = postalCode; }
        public String getCountry() { return country; }
        public void setCountry(String country) { this.country = country; }
    }

    public static class OrderItem {
        private String productId;
        private String productSlug;
        private String sku;
        private String name;
        private String color;
        private String size;
        private String imageUrl;
        private int unitPriceInr;
        private int tailoringFeeInr;
        private int quantity;
        private int lineTotalInr;
        private CustomTailoringSpec tailoring;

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
        public int getLineTotalInr() { return lineTotalInr; }
        public void setLineTotalInr(int lineTotalInr) { this.lineTotalInr = lineTotalInr; }
        public CustomTailoringSpec getTailoring() { return tailoring; }
        public void setTailoring(CustomTailoringSpec tailoring) { this.tailoring = tailoring; }
    }

    public static class StatusEvent {
        private String status;
        private String note;
        private Instant timestamp;

        public StatusEvent() {}
        public StatusEvent(String status, String note, Instant timestamp) {
            this.status = status;
            this.note = note;
            this.timestamp = timestamp;
        }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public String getNote() { return note; }
        public void setNote(String note) { this.note = note; }
        public Instant getTimestamp() { return timestamp; }
        public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
    }
}
