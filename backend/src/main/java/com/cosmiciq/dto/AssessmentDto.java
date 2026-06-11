package com.cosmiciq.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssessmentDto {
    private UUID id;
    private String title;
    private String description;
    private String category;
    private int durationMinutes;
    private double passingScore;
    private UUID createdById;
    private String createdByName;
    private List<QuestionDto> questions;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class QuestionDto {
        private UUID id;
        private String questionText;
        private String questionType;
        private int points;
        private List<OptionDto> options;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OptionDto {
        private UUID id;
        private String optionText;
        private Boolean isCorrect; // Nullable to hide it from employees during test-taking
    }
}
