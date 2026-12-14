
package com.careerlens.backend.service;

import com.careerlens.backend.dto.JobApplicationRequest;
import com.careerlens.backend.dto.JobApplicationResponse;
import com.careerlens.backend.dto.ApplicationStatisticsResponse;

import com.careerlens.backend.entity.JobApplication;
import com.careerlens.backend.entity.JobApplication.ApplicationStatus;
import com.careerlens.backend.entity.User;

import com.careerlens.backend.repository.JobApplicationRepository;
import com.careerlens.backend.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.net.URI;
import java.util.List;


@Service
@Transactional
public class JobApplicationService {

    private final JobApplicationRepository
            applicationRepository;

    private final UserRepository userRepository;


    // Constructor injection

    public JobApplicationService(
            JobApplicationRepository applicationRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;

    }


    // Get authenticated user

    private User getUser(String email) {

        return userRepository.findByEmail(email)

                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "User not found"
                        )
                );

    }


    // Verify application ownership

    private JobApplication getOwnedApplication(
            Long applicationId,
            Long userId) {

        return applicationRepository
                .findByIdAndUserId(applicationId, userId)

                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Application not found"
                        )
                );

    }


    // Clean optional text fields

    private String cleanText(String value) {

        return value == null ? "" : value.trim();

    }


    // Validate optional job link

    private String validateJobLink(String value) {

        String link = cleanText(value);

        if (link.isEmpty()) {
            return "";
        }

        try {

            URI uri = URI.create(link);

            String scheme = uri.getScheme();

            if (scheme == null ||

                    (!scheme.equalsIgnoreCase("http") &&
                     !scheme.equalsIgnoreCase("https")) ||

                    uri.getHost() == null ||

                    uri.getUserInfo() != null) {

                throw new IllegalArgumentException();

            }

            return link;

        } catch (IllegalArgumentException exception) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please provide a valid HTTP or HTTPS job link"
            );

        }

    }


    // Copy request data into entity

    private void updateApplicationFields(
            JobApplication application,
            JobApplicationRequest request) {

        application.setCompanyName(
                request.companyName().trim()
        );

        application.setJobRole(
                request.jobRole().trim()
        );

        application.setLocation(
                cleanText(request.location())
        );

        application.setApplicationDate(
                request.applicationDate()
        );

        application.setStatus(
                request.status()
        );

        application.setJobLink(
                validateJobLink(request.jobLink())
        );

        application.setNotes(
                cleanText(request.notes())
        );

    }


    // CREATE APPLICATION

    public JobApplicationResponse createApplication(
            String email,
            JobApplicationRequest request) {

        User user = getUser(email);

        JobApplication application =
                new JobApplication();

        application.setUser(user);

        updateApplicationFields(application, request);

        JobApplication savedApplication =
                applicationRepository.saveAndFlush(
                        application
                );

        return JobApplicationResponse.fromEntity(
                savedApplication
        );

    }


    // GET ALL APPLICATIONS

    @Transactional(readOnly = true)
    public List<JobApplicationResponse> getAllApplications(
            String email) {

        User user = getUser(email);

        return applicationRepository
                .findByUserIdOrderByCreatedAtDesc(user.getId())

                .stream()

                .map(JobApplicationResponse::fromEntity)

                .toList();

    }


    // GET SINGLE APPLICATION

    @Transactional(readOnly = true)
    public JobApplicationResponse getApplicationById(
            Long applicationId,
            String email) {

        User user = getUser(email);

        JobApplication application =
                getOwnedApplication(
                        applicationId,
                        user.getId()
                );

        return JobApplicationResponse.fromEntity(
                application
        );

    }


    // GET APPLICATIONS BY STATUS

    @Transactional(readOnly = true)
    public List<JobApplicationResponse>
    getApplicationsByStatus(
            String email,
            ApplicationStatus status) {

        User user = getUser(email);

        return applicationRepository

                .findByUserIdAndStatusOrderByCreatedAtDesc(
                        user.getId(),
                        status
                )

                .stream()

                .map(JobApplicationResponse::fromEntity)

                .toList();

    }


    // UPDATE APPLICATION

    public JobApplicationResponse updateApplication(
            Long applicationId,
            String email,
            JobApplicationRequest request) {

        User user = getUser(email);

        JobApplication application =
                getOwnedApplication(
                        applicationId,
                        user.getId()
                );

        updateApplicationFields(application, request);

        JobApplication updatedApplication =
                applicationRepository.saveAndFlush(
                        application
                );

        return JobApplicationResponse.fromEntity(
                updatedApplication
        );

    }


    // UPDATE APPLICATION STATUS

    public JobApplicationResponse updateStatus(
            Long applicationId,
            String email,
            ApplicationStatus status) {

        if (status == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Application status is required"
            );

        }

        User user = getUser(email);

        JobApplication application =
                getOwnedApplication(
                        applicationId,
                        user.getId()
                );

        application.setStatus(status);

        JobApplication updatedApplication =
                applicationRepository.saveAndFlush(
                        application
                );

        return JobApplicationResponse.fromEntity(
                updatedApplication
        );

    }


    // DELETE APPLICATION

    public void deleteApplication(
            Long applicationId,
            String email) {

        User user = getUser(email);

        JobApplication application =
                getOwnedApplication(
                        applicationId,
                        user.getId()
                );

        applicationRepository.delete(application);

    }


    // GET APPLICATION STATISTICS

    @Transactional(readOnly = true)
    public ApplicationStatisticsResponse
    getApplicationStatistics(String email) {

        User user = getUser(email);

        Long userId = user.getId();


        long totalApplications =
                applicationRepository.countByUserId(
                        userId
                );


        long applied =
                applicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.APPLIED
                );


        long shortlisted =
                applicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.SHORTLISTED
                );


        long interviews =
                applicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.INTERVIEW
                );


        long offered =
                applicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.OFFERED
                );


        long rejected =
                applicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.REJECTED
                );


        long withdrawn =
                applicationRepository.countByUserIdAndStatus(
                        userId,
                        ApplicationStatus.WITHDRAWN
                );


        return new ApplicationStatisticsResponse(

                totalApplications,
                applied,
                shortlisted,
                interviews,
                offered,
                rejected,
                withdrawn

        );

    }

}
