package in.attsoftech.vastra.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "coupons")
public class Coupon {

    @Id
    private String id;

    @Indexed(unique = true)
    private String code;

    private String description;
    private String discountType; // percent | flat
    private int value;
    private int minOrderInr;
    private Integer maxDiscountInr;
    private boolean active = true;
    private int usageCount = 0;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDiscountType() { return discountType; }
    public void setDiscountType(String discountType) { this.discountType = discountType; }
    public int getValue() { return value; }
    public void setValue(int value) { this.value = value; }
    public int getMinOrderInr() { return minOrderInr; }
    public void setMinOrderInr(int minOrderInr) { this.minOrderInr = minOrderInr; }
    public Integer getMaxDiscountInr() { return maxDiscountInr; }
    public void setMaxDiscountInr(Integer maxDiscountInr) { this.maxDiscountInr = maxDiscountInr; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public int getUsageCount() { return usageCount; }
    public void setUsageCount(int usageCount) { this.usageCount = usageCount; }
}
