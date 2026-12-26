package ApplyTrack.dto;

import ApplyTrack.model.ApplicationStatus;
import java.time.LocalDate;

public class JobApplicationResponse {

    private Long id;
    private String companyName;
    private String jobTitle;
    private String location;
    private String jobUrl;
    private ApplicationStatus status;
    private LocalDate appliedDate;
    private String notes;

    public JobApplicationResponse(
            Long id,
            String companyName,
            String jobTitle,
            String location,
            String jobUrl,
            ApplicationStatus status,
            LocalDate appliedDate,
            String notes) {

        this.id = id;
        this.companyName = companyName;
        this.jobTitle = jobTitle;
        this.location = location;
        this.jobUrl = jobUrl;
        this.status = status;
        this.appliedDate = appliedDate;
        this.notes = notes;
    }

    public Long getId() { return id; }
    public String getCompanyName() { return companyName; }
    public String getJobTitle() { return jobTitle; }
    public String getLocation() { return location; }
    public String getJobUrl() { return jobUrl; }
    public ApplicationStatus getStatus() { return status; }
    public LocalDate getAppliedDate() { return appliedDate; }
    public String getNotes() { return notes; }
}