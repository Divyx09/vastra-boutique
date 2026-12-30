package in.attsoftech.vastra.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection = "collections")
public class EditorialCollection {

    @Id
    private String id;

    @Indexed(unique = true)
    private String slug;

    private String code;
    private String name;
    private String tagline;
    private String description;
    private String heroImage;
    private boolean featured;
    private List<LookbookPlate> lookbook = new ArrayList<>();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getHeroImage() { return heroImage; }
    public void setHeroImage(String heroImage) { this.heroImage = heroImage; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public List<LookbookPlate> getLookbook() { return lookbook; }
    public void setLookbook(List<LookbookPlate> lookbook) { this.lookbook = lookbook; }

    public static class LookbookHotspot {
        private String productSlug;
        private String label;
        @JsonProperty("xPercent")
        private double xPercent;
        @JsonProperty("yPercent")
        private double yPercent;

        public LookbookHotspot() {}
        public LookbookHotspot(String productSlug, String label, double xPercent, double yPercent) {
            this.productSlug = productSlug;
            this.label = label;
            this.xPercent = xPercent;
            this.yPercent = yPercent;
        }
        public String getProductSlug() { return productSlug; }
        public void setProductSlug(String productSlug) { this.productSlug = productSlug; }
        public String getLabel() { return label; }
        public void setLabel(String label) { this.label = label; }
        @JsonProperty("xPercent")
        public double getXPercent() { return xPercent; }
        public void setXPercent(double xPercent) { this.xPercent = xPercent; }
        @JsonProperty("yPercent")
        public double getYPercent() { return yPercent; }
        public void setYPercent(double yPercent) { this.yPercent = yPercent; }
    }

    public static class LookbookPlate {
        private String plateNumber;
        private String title;
        private String caption;
        private String imageUrl;
        private List<LookbookHotspot> hotspots = new ArrayList<>();

        public LookbookPlate() {}
        public LookbookPlate(String plateNumber, String title, String caption, String imageUrl, List<LookbookHotspot> hotspots) {
            this.plateNumber = plateNumber;
            this.title = title;
            this.caption = caption;
            this.imageUrl = imageUrl;
            this.hotspots = hotspots;
        }
        public String getPlateNumber() { return plateNumber; }
        public void setPlateNumber(String plateNumber) { this.plateNumber = plateNumber; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public String getCaption() { return caption; }
        public void setCaption(String caption) { this.caption = caption; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
        public List<LookbookHotspot> getHotspots() { return hotspots; }
        public void setHotspots(List<LookbookHotspot> hotspots) { this.hotspots = hotspots; }
    }
}
