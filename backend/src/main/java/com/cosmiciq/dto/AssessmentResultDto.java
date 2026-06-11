package com.cosmiciq.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.OffsetDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentResultDto {
    private UUID id;
    private UUID assessmentId;
    private String assessmentTitle;
    private String assessmentCategory;
    private UUID employeeId;
    private String employeeName;
    private Double score;
    private double maxScore;
    private Double percentage;
    private String status; // IN_PROGRESS, PASSED, FAILED
    private OffsetDateTime completedAt;
    private OffsetDateTime createdAt;
}
