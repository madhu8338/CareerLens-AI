
package com.careerlens.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.careerlens.backend.entity.JobApplication;
import com.careerlens.backend.entity.JobApplication.ApplicationStatus;

@Repository
public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    // Retrieve all applications belonging to a user

    List<JobApplication>
    findByUserIdOrderByCreatedAtDesc(Long userId);


    // Retrieve a specific application owned by a user

    Optional<JobApplication>
    findByIdAndUserId(Long id, Long userId);


    // Filter applications by status

    List<JobApplication>
    findByUserIdAndStatusOrderByCreatedAtDesc(
            Long userId,
            ApplicationStatus status
    );


    // Count total applications belonging to a user

    long countByUserId(Long userId);


    // Count applications by status for a user

    long countByUserIdAndStatus(
            Long userId,
            ApplicationStatus status
    );


    // Count applications by status across the platform

    long countByStatus(ApplicationStatus status);

}
