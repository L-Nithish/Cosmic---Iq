package com.cosmiciq.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;
import java.util.UUID;

@Data
public class RegisterRequest {
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @NotBlank(message = "Job title is required")
    private String jobTitle;

    private UUID departmentId;

    private UUID managerId;

    @NotBlank(message = "Role name is required (e.g. ROLE_ADMIN, ROLE_MANAGER, ROLE_EMPLOYEE)")
    private String role;
}
