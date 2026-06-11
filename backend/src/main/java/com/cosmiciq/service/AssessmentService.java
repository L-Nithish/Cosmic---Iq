package com.cosmiciq.service;

import com.cosmiciq.dto.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.UUID;

public interface AssessmentService {
    Page<AssessmentDto> getAssessments(String search, Pageable pageable);
    AssessmentDto getAssessmentById(UUID id, boolean hideAnswers);
    AssessmentDto createAssessment(AssessmentDto assessmentDto, UUID userId);
    AssessmentDto updateAssessment(UUID id, AssessmentDto assessmentDto);
    void deleteAssessment(UUID id);
    
    AssessmentResultDto assignAssessment(AssessmentAssignDto assignDto);
    AssessmentResultDto submitAssessment(UUID resultId, AssessmentSubmitDto submitDto);
    List<AssessmentResultDto> getEmployeeHistory(UUID employeeId);
    List<AssessmentResultDto> getAssessmentResults(UUID assessmentId);
}
