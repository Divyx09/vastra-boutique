package in.attsoftech.vastra.repository;

import in.attsoftech.vastra.model.Cart;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface CartRepository extends MongoRepository<Cart, String> {
    Optional<Cart> findBySessionId(String sessionId);
}
