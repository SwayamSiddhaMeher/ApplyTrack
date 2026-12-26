package ApplyTrack.controller;

import ApplyTrack.dto.JobApplicationRequest;
import ApplyTrack.model.JobApplication;
import ApplyTrack.service.JobApplicationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import ApplyTrack.dto.JobApplicationResponse;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationController {

    private final JobApplicationService jobService;

    public JobApplicationController(JobApplicationService jobService) {
        this.jobService = jobService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> addApplication(
            @Valid @RequestBody JobApplicationRequest request,
            Authentication authentication) {

        JobApplication application = jobService.addApplication(
                request, authentication.getName());

        return Map.of(
                "message", "Job application added successfully",
                "id", application.getId(),
                "companyName", application.getCompanyName(),
                "jobTitle", application.getJobTitle(),
                "status", application.getStatus().name()
        );
    }
    @GetMapping
    public List<JobApplicationResponse> getAllApplications(
            Authentication authentication) {

        return jobService.getAllApplications(authentication.getName());
    }
    @PutMapping("/{id}")
    public Map<String, String> updateApplication(
            @PathVariable Long id,
            @Valid @RequestBody JobApplicationRequest request,
            Authentication authentication) {

        JobApplication application = jobService.updateApplication(
                id,
                request,
                authentication.getName()
        );

        return Map.of(
                "message", "Application updated successfully",
                "companyName", application.getCompanyName(),
                "jobTitle", application.getJobTitle(),
                "status", application.getStatus().name()
        );
    }
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public Map<String, String> deleteApplication(
            @PathVariable Long id,
            Authentication authentication) {

        jobService.deleteApplication(
                id,
                authentication.getName()
        );

        return Map.of(
                "message",
                "Job application deleted successfully"
        );
    }
}