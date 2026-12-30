package in.attsoftech.vastra.repository;

import in.attsoftech.vastra.model.EditorialCollection;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface CollectionRepository extends MongoRepository<EditorialCollection, String> {
    Optional<EditorialCollection> findBySlug(String slug);
}
