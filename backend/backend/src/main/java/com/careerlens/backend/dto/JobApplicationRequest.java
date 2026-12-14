
package com.careerlens.backend.dto;

import com.careerlens.backend.entity.JobApplication.ApplicationStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.PastOrPresent;

import java.time.LocalDate;

public record JobApplicationRequest(

    @NotBlank(message = "Company name is required")
    @Size(max = 150)
    String companyName,

    @NotBlank(message = "Job role is required")
    @Size(max = 150)
    String jobRole,

    @Size(max = 150)
    String location,

    @NotNull(message = "Application date is required")
    @PastOrPresent(
        message = "Application date cannot be in the future"
    )
    LocalDate applicationDate,

    @NotNull(message = "Application status is required")
    ApplicationStatus status,

    @Size(max = 1000)
    String jobLink,

    @Size(max = 2000)
    String notes

) {
}
