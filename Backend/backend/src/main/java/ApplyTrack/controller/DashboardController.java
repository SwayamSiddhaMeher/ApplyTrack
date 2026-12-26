package ApplyTrack.controller;

import ApplyTrack.model.ApplicationStatus;
import ApplyTrack.model.JobApplication;
import ApplyTrack.repository.JobApplicationRepository;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final JobApplicationRepository jobRepository;

    public DashboardController(
            JobApplicationRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    @GetMapping("/stats")
    public Map<String, Long> getDashboardStats(
            Authentication authentication) {

        String email = authentication.getName();

        List<JobApplication> applications =
                jobRepository.findByUserEmail(email);

        long total = applications.size();

        long applied = applications.stream()
                .filter(a -> a.getStatus() == ApplicationStatus.APPLIED)
                .count();

        long assessment = applications.stream()
                .filter(a -> a.getStatus() == ApplicationStatus.ONLINE_ASSESSMENT)
                .count();

        long interviews = applications.stream()
                .filter(a -> a.getStatus() == ApplicationStatus.INTERVIEW)
                .count();

        long offers = applications.stream()
                .filter(a -> a.getStatus() == ApplicationStatus.OFFER_RECEIVED)
                .count();

        long rejected = applications.stream()
                .filter(a -> a.getStatus() == ApplicationStatus.REJECTED)
                .count();

        return Map.of(
                "totalApplications", total,
                "applied", applied,
                "onlineAssessment", assessment,
                "interviews", interviews,
                "offersReceived", offers,
                "rejected", rejected
        );
    }
}