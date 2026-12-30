package in.attsoftech.vastra.repository;

import in.attsoftech.vastra.model.StylingAppointment;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface AppointmentRepository extends MongoRepository<StylingAppointment, String> {
    List<StylingAppointment> findAllByOrderByCreatedAtDesc();
}
