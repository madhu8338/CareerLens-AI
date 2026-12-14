
package com.careerlens.backend.controller;

import java.util.Map;
import java.util.List;
import java.util.LinkedHashMap;
import java.time.Instant;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.careerlens.backend.repository.UserRepository;
import com.careerlens.backend.repository.JobApplicationRepository;
import com.careerlens.backend.entity.JobApplication.ApplicationStatus;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepository;

    private final JobApplicationRepository
        jobApplicationRepository;


    // Constructor injection

    public AdminController(
            UserRepository userRepository,
            JobApplicationRepository jobApplicationRepository
    ) {

        this.userRepository = userRepository;

        this.jobApplicationRepository =
            jobApplicationRepository;

    }


    // Verify administrator access

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {

        return ResponseEntity.ok(
            Map.of(
                "status", "success",
                "message", "Admin access granted",
                "service", "CareerLens AI Admin Portal"
            )
        );

    }


    // Platform statistics

    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> statistics() {

        Map<String, Object> statistics =
            new LinkedHashMap<>();


        statistics.put(
            "status",
            "success"
        );


        // User statistics

        statistics.put(
            "totalUsers",
            userRepository.count()
        );

        statistics.put(
            "totalStudents",
            userRepository.countByRole("USER")
        );

        statistics.put(
            "totalAdmins",
            userRepository.countByRole("ADMIN")
        );


        // Application statistics

        statistics.put(
            "totalApplications",
            jobApplicationRepository.count()
        );

        statistics.put(
            "applied",
            jobApplicationRepository.countByStatus(
                ApplicationStatus.APPLIED
            )
        );

        statistics.put(
            "shortlisted",
            jobApplicationRepository.countByStatus(
                ApplicationStatus.SHORTLISTED
            )
        );

        statistics.put(
            "interviews",
            jobApplicationRepository.countByStatus(
                ApplicationStatus.INTERVIEW
            )
        );

        statistics.put(
            "offered",
            jobApplicationRepository.countByStatus(
                ApplicationStatus.OFFERED
            )
        );

        statistics.put(
            "rejected",
            jobApplicationRepository.countByStatus(
                ApplicationStatus.REJECTED
            )
        );

        statistics.put(
            "withdrawn",
            jobApplicationRepository.countByStatus(
                ApplicationStatus.WITHDRAWN
            )
        );


        statistics.put(
            "lastUpdated",
            Instant.now().toString()
        );


        return ResponseEntity.ok(statistics);

    }


    // Registered user directory
    // Never expose passwords or authentication tokens

    @GetMapping("/users")
    public ResponseEntity<List<Map<String, Object>>> users() {

        List<Map<String, Object>> registeredUsers =
            userRepository.findAll()
                .stream()
                .map(user -> {

                    Map<String, Object> details =
                        new LinkedHashMap<>();

                    details.put(
                        "id",
                        user.getId()
                    );

                    details.put(
                        "name",
                        user.getName()
                    );

                    details.put(
                        "email",
                        user.getEmail()
                    );

                    details.put(
                        "role",
                        user.getRole()
                    );

                    details.put(
                        "totalApplications",
                        jobApplicationRepository.countByUserId(
                            user.getId()
                        )
                    );

                    return details;

                })
                .toList();


        return ResponseEntity.ok(registeredUsers);

    }

}
