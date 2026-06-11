package com.cosmiciq.controller;

import com.cosmiciq.dto.*;
import com.cosmiciq.security.UserDetailsImpl;
import com.cosmiciq.service.AssessmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/assessments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
@Slf4j
public class AssessmentController {

    private final AssessmentService assessmentService;

    @GetMapping
    public ResponseEntity<Page<AssessmentDto>> getAssessments(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "title,asc") String[] sort) {

        log.info("Fetching assessments list with search={}", search);
        
        Sort.Direction direction = Sort.Direction.fromString(sort[1]);
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sort[0]));
        
        Page<AssessmentDto> assessments = assessmentService.getAssessments(search, pageable);
        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AssessmentDto> getAssessmentById(@PathVariable UUID id, Authentication authentication) {
        log.info("Fetching assessment ID: {}", id);
        
        // Hide correct option indicators for standard employees
        boolean hideAnswers = true;
        if (authentication != null) {
            String role = authentication.getAuthorities().iterator().next().getAuthority();
            if ("ROLE_ADMIN".equals(role) || "ROLE_MANAGER".equals(role)) {
                hideAnswers = false;
            }
        }
        
        AssessmentDto assessment = assessmentService.getAssessmentById(id, hideAnswers);
        return ResponseEntity.ok(assessment);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<AssessmentDto> createAssessment(
            @Valid @RequestBody AssessmentDto assessmentDto,
            Authentication authentication) {
        
        UserDetailsImpl userPrincipal = (UserDetailsImpl) authentication.getPrincipal();
        log.info("Request received to create assessment by user: {}", userPrincipal.getUsername());
        
        AssessmentDto assessment = assessmentService.createAssessment(assessmentDto, userPrincipal.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(assessment);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<AssessmentDto> updateAssessment(
            @PathVariable UUID id,
            @Valid @RequestBody AssessmentDto assessmentDto) {
        log.info("Request received to update assessment ID: {}", id);
        AssessmentDto assessment = assessmentService.updateAssessment(id, assessmentDto);
        return ResponseEntity.ok(assessment);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteAssessment(@PathVariable UUID id) {
        log.info("Request received to delete assessment ID: {}", id);
        assessmentService.deleteAssessment(id);
        return ResponseEntity.ok(Map.of("message", "Assessment deleted successfully"));
    }

    @PostMapping("/assign")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<AssessmentResultDto> assignAssessment(@Valid @RequestBody AssessmentAssignDto assignDto) {
        log.info("Assigning assessment ID: {} to employee ID: {}", assignDto.getAssessmentId(), assignDto.getEmployeeId());
        AssessmentResultDto result = assessmentService.assignAssessment(assignDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(result);
    }

    @PostMapping("/submit/{resultId}")
    public ResponseEntity<AssessmentResultDto> submitAssessment(
            @PathVariable UUID resultId,
            @Valid @RequestBody AssessmentSubmitDto submitDto) {
        log.info("Submitting assessment answers for result ID: {}", resultId);
        AssessmentResultDto result = assessmentService.submitAssessment(resultId, submitDto);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/history/{employeeId}")
    public ResponseEntity<List<AssessmentResultDto>> getEmployeeHistory(@PathVariable UUID employeeId) {
        log.info("Fetching assessment history for employee ID: {}", employeeId);
        List<AssessmentResultDto> history = assessmentService.getEmployeeHistory(employeeId);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/results/{assessmentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<List<AssessmentResultDto>> getAssessmentResults(@PathVariable UUID assessmentId) {
        log.info("Fetching results details for assessment ID: {}", assessmentId);
        List<AssessmentResultDto> results = assessmentService.getAssessmentResults(assessmentId);
        return ResponseEntity.ok(results);
    }
}
