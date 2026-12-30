package in.attsoftech.vastra.controller;

import in.attsoftech.vastra.dto.Requests;
import in.attsoftech.vastra.model.StylingAppointment;
import in.attsoftech.vastra.repository.AppointmentRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;

    public AppointmentController(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> book(@Valid @RequestBody Requests.CreateAppointmentRequest req) {
        StylingAppointment appt = new StylingAppointment();
        appt.setFullName(req.fullName().trim());
        appt.setEmail(req.email().trim().toLowerCase());
        appt.setPhone(req.phone().trim());
        appt.setOccasionType(req.occasionType().trim());
        appt.setPreferredMode(req.preferredMode().trim());
        appt.setPreferredDate(req.preferredDate().trim());
        appt.setNotes(req.notes());
        appt.setStatus("requested");
        appt.setCreatedAt(Instant.now());

        StylingAppointment saved = appointmentRepository.save(appt);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "message", "Consultation request received. Our bridal stylist will confirm within 4 business hours.",
                "appointment", saved
        ));
    }
}
