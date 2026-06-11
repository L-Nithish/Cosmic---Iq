package com.cosmiciq.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.UUID;

@Data
public class SkillAssignmentDto {
    @NotBlank(message = "Skill ID is required")
    private UUID skillId;

    @NotBlank(message = "Proficiency level is required")
    private String proficiencyLevel; // BEGINNER, INTERMEDIATE, ADVANCED, EXPERT

    @Min(value = 0, message = "Years of experience cannot be negative")
    private double yearsOfExperience;

    private boolean verified;
}
