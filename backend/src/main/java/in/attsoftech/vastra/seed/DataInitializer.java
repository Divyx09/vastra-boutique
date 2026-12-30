package in.attsoftech.vastra.seed;

import in.attsoftech.vastra.config.AppProperties;
import in.attsoftech.vastra.model.Coupon;
import in.attsoftech.vastra.model.EditorialCollection;
import in.attsoftech.vastra.model.Product;
import in.attsoftech.vastra.repository.CollectionRepository;
import in.attsoftech.vastra.repository.CouponRepository;
import in.attsoftech.vastra.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final AppProperties appProperties;
    private final CollectionRepository collectionRepository;
    private final ProductRepository productRepository;
    private final CouponRepository couponRepository;

    public DataInitializer(
            AppProperties appProperties,
            CollectionRepository collectionRepository,
            ProductRepository productRepository,
            CouponRepository couponRepository
    ) {
        this.appProperties = appProperties;
        this.collectionRepository = collectionRepository;
        this.productRepository = productRepository;
        this.couponRepository = couponRepository;
    }

    @Override
    public void run(String... args) {
        if (!appProperties.getSeed().isEnabled()) {
            log.info("[seed] APP_SEED_ENABLED=false — skipping startup seed.");
            return;
        }
        try {
            seedCollections();
            seedProducts();
            seedCoupons();
            log.info("[seed] Vastra Boutique idempotent seed completed.");
        } catch (Exception ex) {
            log.warn("[seed] Could not seed MongoDB on startup (verify MONGODB_URI): {}", ex.getMessage());
        }
    }

    private void seedCollections() {
        EditorialCollection c = new EditorialCollection();
        c.setSlug("utsav-26-banaras-chanderi");
        c.setCode("EDIT // 026");
        c.setName("Heirloom Looms");
        c.setTagline("Handwoven Kanjeevaram silks, Banarasi brocades, and made-to-measure blouse tailoring crafted with two-inch alteration margins.");
        c.setDescription("Curated in direct partnership with master weaver clusters across Varanasi, Kanchipuram, and Chanderi. Every drape ships with optional Masterji custom blouse tailoring and hand-finished fall & pico.");
        c.setHeroImage("/images/saree_gold_silk.jpg");
        c.setFeatured(true);
        c.setLookbook(List.of(
                new EditorialCollection.LookbookPlate(
                        "01",
                        "Sindoor Heirloom Study",
                        "Pure Katan Banarasi silk woven with antique gold zari kadwa motifs.",
                        "/images/saree_red_hero.jpg",
                        List.of(new EditorialCollection.LookbookHotspot("sindoor-banarasi-katan", "Sindoor Banarasi", 52, 54))
                ),
                new EditorialCollection.LookbookPlate(
                        "02",
                        "Atelier Dori Back Detail",
                        "Emerald brocade drape paired with a custom-fitted tie-back crimson blouse.",
                        "/images/saree_emerald.jpg",
                        List.of(new EditorialCollection.LookbookHotspot("emerald-brocade-saree", "Emerald Brocade", 50, 46))
                ),
                new EditorialCollection.LookbookPlate(
                        "03",
                        "Pichwai Festive Trousseau",
                        "Rani pink raw silk lehenga accented with hand-painted lotus motifs and gota border.",
                        "/images/lehenga_pink_2.jpg",
                        List.of(new EditorialCollection.LookbookHotspot("pichwai-rani-lehenga", "Pichwai Lehenga", 50, 56))
                )
        ));

        collectionRepository.findBySlug(c.getSlug()).ifPresent(existing -> c.setId(existing.getId()));
        collectionRepository.save(c);
    }

    private void seedProducts() {
        List<Product> items = List.of(
                makeProduct("kanjeevaram-gold-bridal", "VB-SR-001", "Kanjeevaram Gold Bridal Saree",
                        "Pure mulberry tissue silk with temple zari border",
                        "Woven over 18 days on traditional pit looms in Kanchipuram, featuring interlocking pure gold-dipped zari korvai borders and an unstitched contrast maroon brocade blouse piece.",
                        "Sarees", "Bridal", "Pure Mulberry Kanjeevaram Silk", "Kanchipuram, Tamil Nadu",
                        "Ships in 3–5 days (7–10 days with custom blouse)", true, true, true, 32500, 38000,
                        List.of("Dry clean only", "Refold every 3 months in muslin cloth", "Keep zari away from direct perfume"),
                        List.of("Silk Mark certified pure mulberry weave", "Includes 1m contrast maroon woven blouse piece", "Optional custom Masterji blouse & hand-stitched fall/pico"),
                        List.of("saree", "bridal", "kanjeevaram", "gold", "silk"),
                        List.of(new Product.ProductVariant("Antique Gold", "#B99347", "/images/saree_gold_silk.jpg", "/images/saree_gold_jewel.jpg",
                                List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 5))))),

                makeProduct("sindoor-banarasi-katan", "VB-SR-002", "Sindoor Banarasi Katan Saree",
                        "Crimson kadwa-weave heirloom drape",
                        "Rich sindoor crimson katan silk highlighted with hand-woven floral jaal borders. Pairs effortlessly with sweetheart or deep-U potli tie-back blouses.",
                        "Sarees", "Bridal", "Pure Katan Banarasi Silk", "Varanasi, Uttar Pradesh",
                        "Ships in 2–4 days", true, true, true, 24900, 29500,
                        List.of("Dry clean only", "Store flat in breathable cotton bag"),
                        List.of("Handloom kadwa floral pallu", "Lustrous heirloom drape with subtle zari sheen", "2-inch alteration margin inside custom blouse option"),
                        List.of("saree", "red", "banarasi", "bridal"),
                        List.of(new Product.ProductVariant("Sindoor Red", "#8E1E26", "/images/saree_red_hero.jpg", "/images/saree_gold_silk.jpg",
                                List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 6))))),

                makeProduct("emerald-brocade-saree", "VB-SR-003", "Emerald Brocade Silk Saree",
                        "Forest moss zari with crimson tie-back blouse",
                        "Statement dual-tone brocade silk designed specifically to pair with a contrasting rust-crimson dori tie-back blouse. Lightweight enough for long evening pheras.",
                        "Sarees", "Festive", "Handwoven Banarasi Brocade", "Varanasi, Uttar Pradesh",
                        "Ships in 2–4 days", true, true, true, 16900, 19900,
                        List.of("Dry clean only", "Steam iron on reverse"),
                        List.of("Contrast rust brocade blouse piece included", "Handcrafted scalloped zari edge", "Supports custom dori & tassel back finish"),
                        List.of("saree", "green", "emerald", "festive", "blouse"),
                        List.of(
                                new Product.ProductVariant("Emerald Moss", "#4C6232", "/images/saree_emerald.jpg", "/images/saree_green_red.jpg",
                                        List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 7))),
                                new Product.ProductVariant("Forest Paithani", "#165239", "/images/saree_green_red.jpg", "/images/saree_emerald.jpg",
                                        List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 4)))
                        )),

                makeProduct("marigold-zari-silk", "VB-SR-004", "Marigold Zari Katan Saree",
                        "Saffron gold silk with rust brocade pairing",
                        "Luminous haldi-marigold pure silk woven with delicate antique motifs and paired with a contrasting burnt-terracotta woven blouse piece.",
                        "Sarees", "Festive", "Pure Mulberry Silk", "Maheshwar, Madhya Pradesh",
                        "Ships in 2–3 days", true, true, false, 14500, null,
                        List.of("Dry clean recommended", "Store away from moisture"),
                        List.of("Featherlight 6-yard festive fall", "Rich woven zari pallu", "Made-to-measure blouse tailoring available"),
                        List.of("saree", "gold", "marigold", "yellow", "haldi"),
                        List.of(new Product.ProductVariant("Saffron Gold", "#D0842A", "/images/saree_gold_jewel.jpg", "/images/saree_gold_silk.jpg",
                                List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 8))))),

                makeProduct("olive-tissue-organza", "VB-SR-005", "Olive Tissue Organza Saree",
                        "Sheer woven botanical zari organza",
                        "Sculptural metallic olive organza dotted with delicate silver-gold floral butis. Minimalist modern silhouette ideal for cocktail evenings and daytime ceremonies.",
                        "Sarees", "Handloom", "Handwoven Tissue Organza", "Chanderi, Madhya Pradesh",
                        "Ships in 2–3 days", true, true, false, 12800, 14900,
                        List.of("Gentle dry clean only", "Hang on padded silk hanger"),
                        List.of("Crisp sheer Chanderi tissue drape", "Silver-gold antique zari floral scatter", "Includes matching olive tissue blouse piece"),
                        List.of("saree", "organza", "olive", "handloom"),
                        List.of(new Product.ProductVariant("Antique Olive", "#6D6E2E", "/images/saree_green_bgred.jpg", "/images/saree_emerald.jpg",
                                List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 5))))),

                makeProduct("kasavu-ivory-handloom", "VB-SR-006", "Kasavu Ivory Zari Saree",
                        "Kora off-white cotton silk with wide gold border",
                        "Understated heirloom elegance crafted from unbleached kora cotton-silk framed by a gleaming 4-inch kasavu gold zari border.",
                        "Sarees", "Handloom", "Handloom Cotton Silk", "Balaramapuram, Kerala",
                        "Ships in 48 hours", true, true, false, 8900, null,
                        List.of("Dry clean or gentle cold hand wash", "Iron on medium silk setting"),
                        List.of("Breathable all-day kora weave", "4-inch mirror-finish kasavu border", "Customizable sleeve & neckline blouse tailoring"),
                        List.of("saree", "ivory", "kasavu", "handloom", "daywear"),
                        List.of(new Product.ProductVariant("Kora Ivory", "#ECE4D0", "/images/saree_ivory_gold.jpg", "/images/saree_gold_jewel.jpg",
                                List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 10))))),

                makeProduct("pichwai-rani-lehenga", "VB-LH-001", "Pichwai Rani Bridal Lehenga",
                        "Hand-painted lotus & gota silk kali lehenga",
                        "Signature rani-pink raw silk lehenga illustrated with traditional Nathdwara Pichwai motifs along the ghera, framed by antique marodi zari borders and organza dupatta.",
                        "Lehengas", "Bridal", "Raw Silk & Organza Dupatta", "Jaipur, Rajasthan",
                        "Ships in 5–8 days", true, false, true, 42000, 48500,
                        List.of("Dry clean only", "Store flat in acid-free tissue"),
                        List.of("16-kali full flared skirt with can-can lining", "Hand-embellished sleeveless choli included", "Custom bust/waist/length tailoring available"),
                        List.of("lehenga", "pink", "bridal", "pichwai", "jaipur"),
                        List.of(new Product.ProductVariant("Rani Pink", "#D63B6C", "/images/lehenga_pink_2.jpg", "/images/saree_pink_1.jpg",
                                List.of(
                                        new Product.SizeStock("XS", 2),
                                        new Product.SizeStock("S", 3),
                                        new Product.SizeStock("M", 4),
                                        new Product.SizeStock("L", 3),
                                        new Product.SizeStock("XL", 1)
                                )))),

                makeProduct("zardozi-crimson-lehenga", "VB-LH-002", "Zardozi Crimson Bridal Lehenga",
                        "Hand-embroidered dabka velvet bridal ensemble",
                        "Opulent deep-crimson bridal lehenga adorned with hand-worked silver-gold dabka, resham, and pearl tassels across the veil and cropped bridal choli.",
                        "Lehengas", "Bridal", "Micro Silk Velvet & Net Veil", "Lucknow, Uttar Pradesh",
                        "Made to order · Ships in 10–14 days", true, false, true, 64000, 72000,
                        List.of("Specialist bridal dry clean only", "Keep folded with silica pack"),
                        List.of("Over 240 artisan hours of hand zardozi", "Double dupatta (veil + shoulder drape)", "Included bespoke Masterji fit notes & alterations"),
                        List.of("lehenga", "red", "bridal", "zardozi", "velvet"),
                        List.of(
                                new Product.ProductVariant("Bridal Crimson", "#9A151B", "/images/lehenga_red_2.jpg", "/images/lehenga_red_1.jpg",
                                        List.of(
                                                new Product.SizeStock("XS", 1),
                                                new Product.SizeStock("S", 2),
                                                new Product.SizeStock("M", 3),
                                                new Product.SizeStock("L", 2),
                                                new Product.SizeStock("XL", 0)
                                        )),
                                new Product.ProductVariant("Vermilion Gold", "#C12026", "/images/lehenga_red_1.jpg", "/images/lehenga_red_2.jpg",
                                        List.of(
                                                new Product.SizeStock("S", 2),
                                                new Product.SizeStock("M", 2),
                                                new Product.SizeStock("L", 1)
                                        ))
                        )),

                makeProduct("kesari-mirror-anarkali", "VB-AN-001", "Kesari Mirror-Work Anarkali",
                        "Haldi-ready flared Chanderi silk anarkali",
                        "Sunlit kesari yellow flared kurta dress featuring dense gotta-patti mirror embroidery across the yoke and delicate zari-trimmed borders.",
                        "Anarkalis", "Festive", "Chanderi Silk Blend", "Jaipur, Rajasthan",
                        "Ships in 48 hours", false, false, false, 9400, 11200,
                        List.of("Dry clean recommended", "Warm steam only"),
                        List.of("Flattering kalidar waist flare", "Soft mulmul cotton full lining", "2-inch internal side seam margins"),
                        List.of("anarkali", "yellow", "haldi", "festive", "kurta"),
                        List.of(new Product.ProductVariant("Kesari Yellow", "#D8A627", "/images/kurta_yellow_1.jpg", "/images/kurta_yellow_2.jpg",
                                List.of(
                                        new Product.SizeStock("XS", 3),
                                        new Product.SizeStock("S", 5),
                                        new Product.SizeStock("M", 6),
                                        new Product.SizeStock("L", 4),
                                        new Product.SizeStock("XL", 2)
                                )))),

                makeProduct("mustard-chanderi-kurta", "VB-KR-001", "Mustard Chanderi Kurta Set",
                        "Resham-embroidered kurta with printed dupatta",
                        "Daytime festive essential pairing an ivory-floral embroidered mustard Chanderi kurta with a breezy hand-printed organza dupatta.",
                        "Kurta Sets", "Daywear", "Chanderi Cotton Silk", "Chanderi, Madhya Pradesh",
                        "Ships in 48 hours", false, false, false, 6800, null,
                        List.of("Gentle dry clean or cold wash", "Dry in shade"),
                        List.of("Fine ivory thread resham neckline", "Breathable cotton lining inside kurta", "Includes coordinating printed dupatta"),
                        List.of("kurta", "yellow", "chanderi", "daywear"),
                        List.of(new Product.ProductVariant("Mustard Ochre", "#CEAE1E", "/images/kurta_yellow_2.jpg", "/images/kurta_yellow_1.jpg",
                                List.of(
                                        new Product.SizeStock("XS", 4),
                                        new Product.SizeStock("S", 6),
                                        new Product.SizeStock("M", 8),
                                        new Product.SizeStock("L", 5),
                                        new Product.SizeStock("XL", 3)
                                )))),

                makeProduct("rose-sequin-organza-drape", "VB-DP-001", "Rose Sequin Organza Saree",
                        "Featherlight hand-sequined festive drape",
                        "Sheer blush-rose organza brightened with fine antique gold sequin diagonals. Effortlessly elevated for sangeet nights and intimate receptions.",
                        "Dupattas", "Festive", "Pure Silk Organza", "Surat & Jaipur Atelier",
                        "Ships in 2–3 days", true, true, false, 11200, 13500,
                        List.of("Dry clean only", "Fold gently away from rough embroidery"),
                        List.of("Hand-tacked micro gold sequins", "Airy sheer silhouette", "Custom matching blouse tailoring supported"),
                        List.of("organza", "pink", "dupatta", "saree", "festive"),
                        List.of(new Product.ProductVariant("Rose Magenta", "#D1469A", "/images/saree_pink_1.jpg", "/images/lehenga_pink_2.jpg",
                                List.of(new Product.SizeStock("Free Size (5.5m + 1m)", 6)))))
        );

        for (Product p : items) {
            productRepository.findBySlug(p.getSlug()).ifPresent(existing -> p.setId(existing.getId()));
            productRepository.save(p);
        }
    }

    private void seedCoupons() {
        Coupon c1 = new Coupon();
        c1.setCode("FESTIVE10");
        c1.setDescription("10% off festive orders above ₹8,000 (up to ₹5,000 off)");
        c1.setDiscountType("percent");
        c1.setValue(10);
        c1.setMinOrderInr(8000);
        c1.setMaxDiscountInr(5000);
        c1.setActive(true);
        couponRepository.findByCode(c1.getCode()).ifPresent(e -> c1.setId(e.getId()));
        couponRepository.save(c1);

        Coupon c2 = new Coupon();
        c2.setCode("FIRST1000");
        c2.setDescription("₹1,000 flat off orders above ₹10,000");
        c2.setDiscountType("flat");
        c2.setValue(1000);
        c2.setMinOrderInr(10000);
        c2.setActive(true);
        couponRepository.findByCode(c2.getCode()).ifPresent(e -> c2.setId(e.getId()));
        couponRepository.save(c2);
    }

    private Product makeProduct(
            String slug, String sku, String name, String subtitle, String description,
            String category, String occasion, String fabric, String weaveOrigin,
            String dispatchTime, boolean supportsCustomBlouse, boolean supportsFallPico,
            boolean featured, int priceInr, Integer compareAtPriceInr,
            List<String> care, List<String> craft, List<String> tags,
            List<Product.ProductVariant> variants
    ) {
        Product p = new Product();
        p.setSlug(slug);
        p.setSku(sku);
        p.setName(name);
        p.setSubtitle(subtitle);
        p.setDescription(description);
        p.setCategory(category);
        p.setOccasion(occasion);
        p.setFabric(fabric);
        p.setWeaveOrigin(weaveOrigin);
        p.setDispatchTime(dispatchTime);
        p.setSupportsCustomBlouse(supportsCustomBlouse);
        p.setSupportsFallPico(supportsFallPico);
        p.setFeatured(featured);
        p.setPriceInr(priceInr);
        p.setCompareAtPriceInr(compareAtPriceInr);
        p.setCareInstructions(care);
        p.setCraftDetails(craft);
        p.setTags(tags);
        p.setVariants(variants);
        return p;
    }
}
