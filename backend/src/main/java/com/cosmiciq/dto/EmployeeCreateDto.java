package com.cosmiciq.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.UUID;

@Data
public class EmployeeCreateDto {
    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    private String phone;

    @NotBlank(message = "Job title is required")
    private String jobTitle;

    private UUID departmentId;

    private UUID managerId;

    // Optional user details (if login account should be generated on the fly)
    private boolean createAccount;
    private String password;
    private String role; // e.g. ROLE_EMPLOYEE
}
