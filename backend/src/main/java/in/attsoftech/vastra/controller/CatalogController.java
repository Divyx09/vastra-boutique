package in.attsoftech.vastra.controller;

import in.attsoftech.vastra.exception.ApiException;
import in.attsoftech.vastra.model.EditorialCollection;
import in.attsoftech.vastra.model.Product;
import in.attsoftech.vastra.repository.CollectionRepository;
import in.attsoftech.vastra.repository.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class CatalogController {

    private final CollectionRepository collectionRepository;
    private final ProductRepository productRepository;

    public CatalogController(CollectionRepository collectionRepository, ProductRepository productRepository) {
        this.collectionRepository = collectionRepository;
        this.productRepository = productRepository;
    }

    @GetMapping("/collections")
    public Map<String, Object> listCollections() {
        List<EditorialCollection> collections = collectionRepository.findAll();
        EditorialCollection featured = collections.stream()
                .filter(EditorialCollection::isFeatured)
                .findFirst()
                .orElse(collections.isEmpty() ? null : collections.get(0));
        return Map.of(
                "serverTime", Instant.now().toString(),
                "featured", featured == null ? Map.of() : featured,
                "collections", collections
        );
    }

    @GetMapping("/products")
    public Map<String, Object> listProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String occasion,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "featured") String sort
    ) {
        List<Product> filtered = productRepository.findAll().stream()
                .filter(p -> category == null || category.equalsIgnoreCase("All") || p.getCategory().equalsIgnoreCase(category))
                .filter(p -> occasion == null || occasion.equalsIgnoreCase("All") || p.getOccasion().equalsIgnoreCase(occasion))
                .filter(p -> {
                    if (q == null || q.isBlank()) return true;
                    String needle = q.trim().toLowerCase();
                    return p.getName().toLowerCase().contains(needle)
                            || p.getSubtitle().toLowerCase().contains(needle)
                            || p.getFabric().toLowerCase().contains(needle)
                            || p.getSku().toLowerCase().contains(needle)
                            || p.getWeaveOrigin().toLowerCase().contains(needle);
                })
                .toList();

        Comparator<Product> comparator = switch (sort) {
            case "price_asc" -> Comparator.comparingInt(Product::getPriceInr);
            case "price_desc" -> Comparator.comparingInt(Product::getPriceInr).reversed();
            case "newest" -> Comparator.comparing(Product::getCreatedAt).reversed();
            default -> Comparator.comparing(Product::isFeatured, Comparator.reverseOrder())
                    .thenComparing(Comparator.comparingInt(Product::getPriceInr).reversed());
        };

        List<Product> sorted = filtered.stream().sorted(comparator).toList();
        return Map.of(
                "serverTime", Instant.now().toString(),
                "count", sorted.size(),
                "products", sorted
        );
    }

    @GetMapping("/products/{slug}")
    public Map<String, Object> getProduct(@PathVariable String slug) {
        Product product = productRepository.findBySlug(slug.toLowerCase())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "PRODUCT_NOT_FOUND",
                        "Garment \"" + slug + "\" was not found."));

        List<Product> related = productRepository.findAll().stream()
                .filter(p -> !p.getId().equals(product.getId()))
                .sorted(Comparator.comparing((Product p) -> !p.getCategory().equals(product.getCategory()))
                        .thenComparing(p -> !p.isFeatured()))
                .limit(4)
                .toList();

        return Map.of(
                "serverTime", Instant.now().toString(),
                "product", product,
                "related", related
        );
    }
}
