package com.cosmiciq.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.util.UUID;

@Data
public class AssessmentAssignDto {
    @NotNull(message = "Assessment ID is required")
    private UUID assessmentId;

    @NotNull(message = "Employee ID is required")
    private UUID employeeId;
}
