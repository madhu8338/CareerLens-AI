
package com.careerlens.backend.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.careerlens.backend.entity.JobApplication;
import com.careerlens.backend.entity.JobApplication.ApplicationStatus;

public record JobApplicationResponse(

    Long id,

    String companyName,

    String jobRole,

    String location,

    LocalDate applicationDate,

    ApplicationStatus status,

    String jobLink,

    String notes,

    LocalDateTime createdAt,

    LocalDateTime updatedAt

) {

    // Convert entity into response DTO

    public static JobApplicationResponse fromEntity(
            JobApplication application) {

        return new JobApplicationResponse(

            application.getId(),

            application.getCompanyName(),

            application.getJobRole(),

            application.getLocation(),

            application.getApplicationDate(),

            application.getStatus(),

            application.getJobLink(),

            application.getNotes(),

            application.getCreatedAt(),

            application.getUpdatedAt()

        );

    }

}
