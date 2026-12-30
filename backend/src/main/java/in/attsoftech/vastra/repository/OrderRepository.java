package in.attsoftech.vastra.repository;

import in.attsoftech.vastra.model.Order;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends MongoRepository<Order, String> {
    Optional<Order> findByOrderNumberIgnoreCaseAndCustomerEmailIgnoreCase(String orderNumber, String email);
    List<Order> findAllByOrderByCreatedAtDesc();
}
