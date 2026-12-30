package in.attsoftech.vastra.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "products")
public class Product {

    @Id
    private String id;

    @Indexed(unique = true)
    private String slug;

    @Indexed(unique = true)
    private String sku;

    private String name;
    private String subtitle;
    private String description;
    private String category;    // Sarees | Lehengas | Kurta Sets | Anarkalis | Blouses | Dupattas
    private String occasion;    // Bridal | Festive | Handloom | Daywear
    private String fabric;
    private String weaveOrigin;
    private String dispatchTime;
    private boolean supportsCustomBlouse;
    private boolean supportsFallPico;
    private boolean featured;
    private int priceInr;
    private Integer compareAtPriceInr;
    private List<String> careInstructions = new ArrayList<>();
    private List<String> craftDetails = new ArrayList<>();
    private List<String> tags = new ArrayList<>();
    private List<ProductVariant> variants = new ArrayList<>();
    private Instant createdAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSubtitle() { return subtitle; }
    public void setSubtitle(String subtitle) { this.subtitle = subtitle; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getOccasion() { return occasion; }
    public void setOccasion(String occasion) { this.occasion = occasion; }
    public String getFabric() { return fabric; }
    public void setFabric(String fabric) { this.fabric = fabric; }
    public String getWeaveOrigin() { return weaveOrigin; }
    public void setWeaveOrigin(String weaveOrigin) { this.weaveOrigin = weaveOrigin; }
    public String getDispatchTime() { return dispatchTime; }
    public void setDispatchTime(String dispatchTime) { this.dispatchTime = dispatchTime; }
    public boolean isSupportsCustomBlouse() { return supportsCustomBlouse; }
    public void setSupportsCustomBlouse(boolean supportsCustomBlouse) { this.supportsCustomBlouse = supportsCustomBlouse; }
    public boolean isSupportsFallPico() { return supportsFallPico; }
    public void setSupportsFallPico(boolean supportsFallPico) { this.supportsFallPico = supportsFallPico; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public int getPriceInr() { return priceInr; }
    public void setPriceInr(int priceInr) { this.priceInr = priceInr; }
    public Integer getCompareAtPriceInr() { return compareAtPriceInr; }
    public void setCompareAtPriceInr(Integer compareAtPriceInr) { this.compareAtPriceInr = compareAtPriceInr; }
    public List<String> getCareInstructions() { return careInstructions; }
    public void setCareInstructions(List<String> careInstructions) { this.careInstructions = careInstructions; }
    public List<String> getCraftDetails() { return craftDetails; }
    public void setCraftDetails(List<String> craftDetails) { this.craftDetails = craftDetails; }
    public List<String> getTags() { return tags; }
    public void setTags(List<String> tags) { this.tags = tags; }
    public List<ProductVariant> getVariants() { return variants; }
    public void setVariants(List<ProductVariant> variants) { this.variants = variants; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public int getTotalStock() {
        return variants.stream()
                .flatMap(v -> v.getSizes().stream())
                .mapToInt(SizeStock::getStock)
                .sum();
    }

    public boolean isSoldOut() {
        return getTotalStock() <= 0;
    }

    public static class SizeStock {
        private String size;
        private int stock;

        public SizeStock() {}
        public SizeStock(String size, int stock) {
            this.size = size;
            this.stock = stock;
        }
        public String getSize() { return size; }
        public void setSize(String size) { this.size = size; }
        public int getStock() { return stock; }
        public void setStock(int stock) { this.stock = stock; }
    }

    public static class ProductVariant {
        private String color;
        private String hex;
        private String imageUrl;
        private String hoverImageUrl;
        private List<SizeStock> sizes = new ArrayList<>();

        public ProductVariant() {}
        public ProductVariant(String color, String hex, String imageUrl, String hoverImageUrl, List<SizeStock> sizes) {
            this.color = color;
            this.hex = hex;
            this.imageUrl = imageUrl;
            this.hoverImageUrl = hoverImageUrl;
            this.sizes = sizes;
        }
        public String getColor() { return color; }
        public void setColor(String color) { this.color = color; }
        public String getHex() { return hex; }
        public void setHex(String hex) { this.hex = hex; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
        public String getHoverImageUrl() { return hoverImageUrl; }
        public void setHoverImageUrl(String hoverImageUrl) { this.hoverImageUrl = hoverImageUrl; }
        public List<SizeStock> getSizes() { return sizes; }
        public void setSizes(List<SizeStock> sizes) { this.sizes = sizes; }
    }
}
