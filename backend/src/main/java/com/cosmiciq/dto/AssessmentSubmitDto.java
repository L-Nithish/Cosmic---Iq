package com.cosmiciq.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.util.List;
import java.util.UUID;

@Data
public class AssessmentSubmitDto {
    @NotNull(message = "Employee ID is required")
    private UUID employeeId;

    @NotEmpty(message = "Answers list cannot be empty")
    private List<AnswerDto> answers;

    @Data
    public static class AnswerDto {
        @NotNull(message = "Question ID is required")
        private UUID questionId;
        
        @NotNull(message = "Selected option ID is required")
        private UUID selectedOptionId;
    }
}
