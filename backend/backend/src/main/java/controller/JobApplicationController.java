
package com.careerlens.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.careerlens.backend.dto.ApplicationStatisticsResponse;
import com.careerlens.backend.dto.JobApplicationRequest;
import com.careerlens.backend.dto.JobApplicationResponse;
import com.careerlens.backend.entity.JobApplication.ApplicationStatus;
import com.careerlens.backend.service.JobApplicationService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;


@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService applicationService;


    // Constructor injection

    public JobApplicationController(
            JobApplicationService applicationService) {

        this.applicationService = applicationService;

    }


    // CREATE APPLICATION

    @PostMapping
    public ResponseEntity<JobApplicationResponse>
    createApplication(

            @Valid @RequestBody
            JobApplicationRequest request,

            Authentication authentication) {

        JobApplicationResponse response =
                applicationService.createApplication(
                        authentication.getName(),
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);

    }


    // GET ALL APPLICATIONS

    @GetMapping
    public ResponseEntity<List<JobApplicationResponse>>
    getAllApplications(Authentication authentication) {

        return ResponseEntity.ok(

                applicationService.getAllApplications(
                        authentication.getName()
                )

        );

    }


    // GET SINGLE APPLICATION

    @GetMapping("/{id}")
    public ResponseEntity<JobApplicationResponse>
    getApplicationById(

            @PathVariable Long id,

            Authentication authentication) {

        return ResponseEntity.ok(

                applicationService.getApplicationById(
                        id,
                        authentication.getName()
                )

        );

    }


    // FILTER APPLICATIONS BY STATUS

    @GetMapping("/status/{status}")
    public ResponseEntity<List<JobApplicationResponse>>
    getApplicationsByStatus(

            @PathVariable ApplicationStatus status,

            Authentication authentication) {

        return ResponseEntity.ok(

                applicationService.getApplicationsByStatus(
                        authentication.getName(),
                        status
                )

        );

    }


    // UPDATE APPLICATION

    @PutMapping("/{id}")
    public ResponseEntity<JobApplicationResponse>
    updateApplication(

            @PathVariable Long id,

            @Valid @RequestBody
            JobApplicationRequest request,

            Authentication authentication) {

        return ResponseEntity.ok(

                applicationService.updateApplication(
                        id,
                        authentication.getName(),
                        request
                )

        );

    }


    // UPDATE APPLICATION STATUS

    @PatchMapping("/{id}/status")
    public ResponseEntity<JobApplicationResponse>
    updateApplicationStatus(

            @PathVariable Long id,

            @Valid @RequestBody
            StatusUpdateRequest request,

            Authentication authentication) {

        return ResponseEntity.ok(

                applicationService.updateStatus(
                        id,
                        authentication.getName(),
                        request.status()
                )

        );

    }


    // DELETE APPLICATION

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(

            @PathVariable Long id,

            Authentication authentication) {

        applicationService.deleteApplication(
                id,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();

    }


    // GET APPLICATION STATISTICS

    @GetMapping("/statistics")
    public ResponseEntity<ApplicationStatisticsResponse>
    getApplicationStatistics(

            Authentication authentication) {

        return ResponseEntity.ok(

                applicationService.getApplicationStatistics(
                        authentication.getName()
                )

        );

    }


    // DTO for updating application status

    public record StatusUpdateRequest(

            @NotNull(message = "Status is required")
            ApplicationStatus status

    ) {
    }

}
