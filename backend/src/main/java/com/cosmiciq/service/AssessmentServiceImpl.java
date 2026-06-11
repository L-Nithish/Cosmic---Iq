package com.cosmiciq.service;

import com.cosmiciq.dto.*;
import com.cosmiciq.entity.*;
import com.cosmiciq.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.OffsetDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AssessmentServiceImpl implements AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final AssessmentQuestionRepository questionRepository;
    private final QuestionOptionRepository optionRepository;
    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final AssessmentResultRepository resultRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<AssessmentDto> getAssessments(String search, Pageable pageable) {
        Page<Assessment> assessments;
        if (search != null && !search.trim().isEmpty()) {
            assessments = assessmentRepository.searchAssessments(search, pageable);
        } else {
            assessments = assessmentRepository.findAll(pageable);
        }
        return assessments.map(a -> convertToDto(a, true));
    }

    @Override
    @Transactional(readOnly = true)
    public AssessmentDto getAssessmentById(UUID id, boolean hideAnswers) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assessment not found with id: " + id));
        return convertToDto(assessment, hideAnswers);
    }

    @Override
    @Transactional
    public AssessmentDto createAssessment(AssessmentDto assessmentDto, UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        Assessment assessment = Assessment.builder()
                .title(assessmentDto.getTitle())
                .description(assessmentDto.getDescription())
                .category(assessmentDto.getCategory())
                .durationMinutes(assessmentDto.getDurationMinutes())
                .passingScore(assessmentDto.getPassingScore())
                .createdBy(user)
                .build();

        List<AssessmentQuestion> questions = new ArrayList<>();
        if (assessmentDto.getQuestions() != null) {
            for (AssessmentDto.QuestionDto qDto : assessmentDto.getQuestions()) {
                AssessmentQuestion q = AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText(qDto.getQuestionText())
                        .questionType(qDto.getQuestionType() != null ? qDto.getQuestionType() : "MULTIPLE_CHOICE")
                        .points(qDto.getPoints() > 0 ? qDto.getPoints() : 1)
                        .build();

                List<QuestionOption> options = new ArrayList<>();
                if (qDto.getOptions() != null) {
                    for (AssessmentDto.OptionDto oDto : qDto.getOptions()) {
                        options.add(QuestionOption.builder()
                                .question(q)
                                .optionText(oDto.getOptionText())
                                .correct(oDto.getIsCorrect() != null && oDto.getIsCorrect())
                                .build());
                    }
                }
                q.setOptions(options);
                questions.add(q);
            }
        }
        assessment.setQuestions(questions);

        Assessment saved = assessmentRepository.save(assessment);
        log.info("Created new assessment: {}", saved.getTitle());
        return convertToDto(saved, false);
    }

    @Override
    @Transactional
    public AssessmentDto updateAssessment(UUID id, AssessmentDto assessmentDto) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assessment not found with id: " + id));

        assessment.setTitle(assessmentDto.getTitle());
        assessment.setDescription(assessmentDto.getDescription());
        assessment.setCategory(assessmentDto.getCategory());
        assessment.setDurationMinutes(assessmentDto.getDurationMinutes());
        assessment.setPassingScore(assessmentDto.getPassingScore());

        // For simplicity, recreate questions if provided
        if (assessmentDto.getQuestions() != null) {
            assessment.getQuestions().clear();
            for (AssessmentDto.QuestionDto qDto : assessmentDto.getQuestions()) {
                AssessmentQuestion q = AssessmentQuestion.builder()
                        .assessment(assessment)
                        .questionText(qDto.getQuestionText())
                        .questionType(qDto.getQuestionType())
                        .points(qDto.getPoints())
                        .build();

                List<QuestionOption> options = new ArrayList<>();
                if (qDto.getOptions() != null) {
                    for (AssessmentDto.OptionDto oDto : qDto.getOptions()) {
                        options.add(QuestionOption.builder()
                                .question(q)
                                .optionText(oDto.getOptionText())
                                .correct(oDto.getIsCorrect() != null && oDto.getIsCorrect())
                                .build());
                    }
                }
                q.setOptions(options);
                assessment.getQuestions().add(q);
            }
        }

        Assessment saved = assessmentRepository.save(assessment);
        log.info("Updated assessment: {}", saved.getTitle());
        return convertToDto(saved, false);
    }

    @Override
    @Transactional
    public void deleteAssessment(UUID id) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assessment not found with id: " + id));
        assessmentRepository.delete(assessment);
        log.info("Deleted assessment ID: {}", id);
    }

    @Override
    @Transactional
    public AssessmentResultDto assignAssessment(AssessmentAssignDto assignDto) {
        Assessment assessment = assessmentRepository.findById(assignDto.getAssessmentId())
                .orElseThrow(() -> new RuntimeException("Assessment not found"));
        Employee employee = employeeRepository.findById(assignDto.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        double maxScore = assessment.getQuestions().stream()
                .mapToDouble(AssessmentQuestion::getPoints)
                .sum();
        if (maxScore == 0.0) {
            maxScore = 100.00; // default fallback
        }

        AssessmentResult result = AssessmentResult.builder()
                .assessment(assessment)
                .employee(employee)
                .maxScore(maxScore)
                .status("IN_PROGRESS")
                .build();

        AssessmentResult saved = resultRepository.save(result);
        log.info("Assigned assessment {} to employee {}", assessment.getTitle(), employee.getEmail());
        return convertToResultDto(saved);
    }

    @Override
    @Transactional
    public AssessmentResultDto submitAssessment(UUID resultId, AssessmentSubmitDto submitDto) {
        AssessmentResult result = resultRepository.findById(resultId)
                .orElseThrow(() -> new RuntimeException("Assessment assignment not found with id: " + resultId));

        if (!"IN_PROGRESS".equals(result.getStatus())) {
            throw new RuntimeException("Assessment has already been completed or submitted");
        }

        Assessment assessment = result.getAssessment();
        List<AssessmentQuestion> questions = assessment.getQuestions();

        double scoredPoints = 0.0;
        double maxPoints = 0.0;

        // Map submitted answers by question ID
        Map<UUID, UUID> answersMap = submitDto.getAnswers().stream()
                .collect(Collectors.toMap(
                        AssessmentSubmitDto.AnswerDto::getQuestionId,
                        AssessmentSubmitDto.AnswerDto::getSelectedOptionId,
                        (a1, a2) -> a1
                ));

        for (AssessmentQuestion q : questions) {
            maxPoints += q.getPoints();
            UUID selectedOptionId = answersMap.get(q.getId());
            if (selectedOptionId != null) {
                // Verify correctness of selected option
                Optional<QuestionOption> selectedOpt = q.getOptions().stream()
                        .filter(o -> o.getId().equals(selectedOptionId))
                        .findFirst();

                if (selectedOpt.isPresent() && selectedOpt.get().isCorrect()) {
                    scoredPoints += q.getPoints();
                }
            }
        }

        if (maxPoints == 0.0) {
            maxPoints = 100.00;
        }

        double percentage = (scoredPoints / maxPoints) * 100.00;
        String finalStatus = percentage >= assessment.getPassingScore() ? "PASSED" : "FAILED";

        result.setScore(scoredPoints);
        result.setMaxScore(maxPoints);
        result.setPercentage(percentage);
        result.setStatus(finalStatus);
        result.setCompletedAt(OffsetDateTime.now());

        AssessmentResult savedResult = resultRepository.save(result);
        log.info("Assessment result calculated. Employee: {}, Title: {}, Scored: {}, Status: {}", 
                result.getEmployee().getEmail(), assessment.getTitle(), scoredPoints, finalStatus);
        
        return convertToResultDto(savedResult);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AssessmentResultDto> getEmployeeHistory(UUID employeeId) {
        return resultRepository.findByEmployeeId(employeeId).stream()
                .map(this::convertToResultDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<AssessmentResultDto> getAssessmentResults(UUID assessmentId) {
        return resultRepository.findByAssessmentId(assessmentId).stream()
                .map(this::convertToResultDto)
                .toList();
    }

    private AssessmentDto convertToDto(Assessment assessment, boolean hideAnswers) {
        if (assessment == null) return null;

        List<AssessmentDto.QuestionDto> qDtos = assessment.getQuestions().stream()
                .map(q -> {
                    List<AssessmentDto.OptionDto> oDtos = q.getOptions().stream()
                            .map(o -> AssessmentDto.OptionDto.builder()
                                    .id(o.getId())
                                    .optionText(o.getOptionText())
                                    .isCorrect(hideAnswers ? null : o.isCorrect()) // Hide correct flag during test taking
                                    .build())
                            .toList();

                    return AssessmentDto.QuestionDto.builder()
                            .id(q.getId())
                            .questionText(q.getQuestionText())
                            .questionType(q.getQuestionType())
                            .points(q.getPoints())
                            .options(oDtos)
                            .build();
                })
                .toList();

        return AssessmentDto.builder()
                .id(assessment.getId())
                .title(assessment.getTitle())
                .description(assessment.getDescription())
                .category(assessment.getCategory())
                .durationMinutes(assessment.getDurationMinutes())
                .passingScore(assessment.getPassingScore())
                .createdById(assessment.getCreatedBy() != null ? assessment.getCreatedBy().getId() : null)
                .createdByName(assessment.getCreatedBy() != null ? assessment.getCreatedBy().getEmail() : "System")
                .questions(qDtos)
                .build();
    }

    private AssessmentResultDto convertToResultDto(AssessmentResult res) {
        if (res == null) return null;
        return AssessmentResultDto.builder()
                .id(res.getId())
                .assessmentId(res.getAssessment().getId())
                .assessmentTitle(res.getAssessment().getTitle())
                .assessmentCategory(res.getAssessment().getCategory())
                .employeeId(res.getEmployee().getId())
                .employeeName(res.getEmployee().getFirstName() + " " + res.getEmployee().getLastName())
                .score(res.getScore())
                .maxScore(res.getMaxScore())
                .percentage(res.getPercentage())
                .status(res.getStatus())
                .completedAt(res.getCompletedAt())
                .createdAt(res.getCreatedAt())
                .build();
    }
}
