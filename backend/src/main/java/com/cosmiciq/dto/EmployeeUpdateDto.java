package com.cosmiciq.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.UUID;

@Data
public class EmployeeUpdateDto {
    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    private String phone;

    @NotBlank(message = "Job title is required")
    private String jobTitle;

    private UUID departmentId;

    private UUID managerId;

    @NotBlank(message = "Status is required")
    private String status; // ACTIVE, INACTIVE, SUSPENDED
}
