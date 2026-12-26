package ApplyTrack.service;

import ApplyTrack.dto.JobApplicationRequest;
import ApplyTrack.model.JobApplication;
import ApplyTrack.model.User;
import ApplyTrack.repository.JobApplicationRepository;
import ApplyTrack.repository.UserRepository;
import ApplyTrack.dto.JobApplicationResponse;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class JobApplicationService {

    private final JobApplicationRepository jobRepository;
    private final UserRepository userRepository;

    public JobApplicationService(
            JobApplicationRepository jobRepository,
            UserRepository userRepository) {

        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    public JobApplication addApplication(
            JobApplicationRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        JobApplication application = new JobApplication();

        application.setCompanyName(request.getCompanyName());
        application.setJobTitle(request.getJobTitle());
        application.setLocation(request.getLocation());
        application.setJobUrl(request.getJobUrl());
        application.setStatus(request.getStatus());
        application.setAppliedDate(request.getAppliedDate());
        application.setNotes(request.getNotes());
        application.setUser(user);

        return jobRepository.save(application);
    }
    public List<JobApplicationResponse> getAllApplications(String email) {

        return jobRepository.findByUserEmail(email)
                .stream()
                .map(application -> new JobApplicationResponse(
                        application.getId(),
                        application.getCompanyName(),
                        application.getJobTitle(),
                        application.getLocation(),
                        application.getJobUrl(),
                        application.getStatus(),
                        application.getAppliedDate(),
                        application.getNotes()
                ))
                .toList();
    }
    public JobApplication updateApplication(
            Long id,
            JobApplicationRequest request,
            String email) {

        JobApplication application =
                jobRepository.findByIdAndUserEmail(id, email)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Application not found"));

        application.setCompanyName(request.getCompanyName());
        application.setJobTitle(request.getJobTitle());
        application.setLocation(request.getLocation());
        application.setJobUrl(request.getJobUrl());
        application.setStatus(request.getStatus());
        application.setAppliedDate(request.getAppliedDate());
        application.setNotes(request.getNotes());

        return jobRepository.save(application);
    }
    public void deleteApplication(Long id, String email) {

        JobApplication application =
                jobRepository.findByIdAndUserEmail(id, email)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Application not found"));

        jobRepository.delete(application);
    }
}