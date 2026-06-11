package com.cosmiciq.service;

import com.cosmiciq.dto.DashboardStatsDto;
import com.cosmiciq.entity.*;
import com.cosmiciq.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.OffsetDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AnalyticsServiceImpl implements AnalyticsService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final AssessmentRepository assessmentRepository;
    private final AssessmentResultRepository resultRepository;
    private final EmployeeSkillRepository employeeSkillRepository;
    private final SkillRepository skillRepository;

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsDto getDashboardStats() {
        log.info("Calculating real-time database dashboard statistics...");

        // 1. Core aggregations
        long totalEmployees = employeeRepository.countActiveEmployees();
        long totalAssessments = assessmentRepository.count();
        
        Double avgScoreVal = resultRepository.getAverageScore();
        double averageScore = avgScoreVal != null ? avgScoreVal : 0.0;

        long completedAssessments = resultRepository.countCompletedAssessments();
        long totalResultRecords = resultRepository.count();
        double completionRate = totalResultRecords > 0 ? ((double) completedAssessments / totalResultRecords) * 100.0 : 0.0;

        // 2. Department performance calculations
        List<Department> departments = departmentRepository.findAll();
        List<DashboardStatsDto.DeptPerformance> deptPerformances = new ArrayList<>();

        for (Department dept : departments) {
            List<Employee> deptEmployees = employeeRepository.findAll().stream()
                    .filter(e -> e.getDepartment() != null && e.getDepartment().getId().equals(dept.getId()))
                    .toList();

            long empCount = deptEmployees.size();
            
            // Fetch results for these employees
            List<AssessmentResult> deptResults = deptEmployees.stream()
                    .flatMap(e -> resultRepository.findByEmployeeId(e.getId()).stream())
                    .toList();

            double deptAvgScore = 0.0;
            double deptCompRate = 0.0;

            if (!deptResults.isEmpty()) {
                List<AssessmentResult> completedDeptResults = deptResults.stream()
                        .filter(r -> "PASSED".equals(r.getStatus()) || "FAILED".equals(r.getStatus()))
                        .toList();

                if (!completedDeptResults.isEmpty()) {
                    deptAvgScore = completedDeptResults.stream()
                            .mapToDouble(AssessmentResult::getPercentage)
                            .average()
                            .orElse(0.0);
                }

                deptCompRate = ((double) completedDeptResults.size() / deptResults.size()) * 100.0;
            }

            deptPerformances.add(DashboardStatsDto.DeptPerformance.builder()
                    .departmentName(dept.getName())
                    .employeeCount(empCount)
                    .averageScore(deptAvgScore)
                    .completionRate(deptCompRate)
                    .build());
        }

        // 3. Skill & Proficiency Distributions
        List<EmployeeSkill> allEmployeeSkills = employeeSkillRepository.findAll();
        
        Map<String, Long> skillDistribution = allEmployeeSkills.stream()
                .collect(Collectors.groupingBy(
                        es -> es.getSkill().getName(),
                        Collectors.counting()
                ));

        Map<String, Long> proficiencyDistribution = allEmployeeSkills.stream()
                .collect(Collectors.groupingBy(
                        EmployeeSkill::getProficiencyLevel,
                        Collectors.counting()
                ));

        // Ensure all standard levels are present in mapping
        for (String level : Arrays.asList("BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT")) {
            proficiencyDistribution.putIfAbsent(level, 0L);
        }

        // 4. Recent Activity Log
        List<AssessmentResult> recentResults = resultRepository.findAll().stream()
                .sorted(Comparator.comparing(AssessmentResult::getCreatedAt).reversed())
                .limit(5)
                .toList();

        List<DashboardStatsDto.RecentActivity> recentActivities = recentResults.stream()
                .map(r -> {
                    String empName = r.getEmployee().getFirstName() + " " + r.getEmployee().getLastName();
                    String action = "Started assessment: '" + r.getAssessment().getTitle() + "'";
                    String result = "IN PROGRESS";
                    
                    if ("PASSED".equals(r.getStatus()) || "FAILED".equals(r.getStatus())) {
                        action = "Completed assessment: '" + r.getAssessment().getTitle() + "'";
                        result = r.getStatus() + " (" + String.format("%.1f", r.getPercentage()) + "%)";
                    }

                    return DashboardStatsDto.RecentActivity.builder()
                            .employeeName(empName)
                            .action(action)
                            .result(result)
                            .timeAgo("Recently") // Simple representation
                            .build();
                })
                .toList();

        // 5. AI Insights: Real-time Skill Gap Detection
        List<DashboardStatsDto.SkillGap> skillGaps = new ArrayList<>();
        List<Skill> allSkills = skillRepository.findAll();

        for (Department dept : departments) {
            List<Employee> deptEmployees = employeeRepository.findAll().stream()
                    .filter(e -> e.getDepartment() != null && e.getDepartment().getId().equals(dept.getId()))
                    .toList();
            
            if (deptEmployees.isEmpty()) continue;

            for (Skill skill : allSkills) {
                // Find how many in department have this skill
                long possessedCount = deptEmployees.stream()
                        .flatMap(e -> employeeSkillRepository.findByEmployeeId(e.getId()).stream())
                        .filter(es -> es.getSkill().getId().equals(skill.getId()))
                        .count();

                // Target count is dynamic based on department size (e.g. 50% of Engineering should have Java/React)
                long targetCount = 1;
                if ("Engineering".equalsIgnoreCase(dept.getName())) {
                    if ("Java".equalsIgnoreCase(skill.getName()) || "React".equalsIgnoreCase(skill.getName()) || "TypeScript".equalsIgnoreCase(skill.getName())) {
                        targetCount = Math.max(1, (long) Math.ceil(deptEmployees.size() * 0.6));
                    }
                }

                if (possessedCount < targetCount) {
                    String gapLevel = "LOW";
                    long diff = targetCount - possessedCount;
                    if (diff >= 2) gapLevel = "HIGH";
                    else if (diff == 1) gapLevel = "MEDIUM";

                    skillGaps.add(DashboardStatsDto.SkillGap.builder()
                            .skillName(skill.getName())
                            .departmentName(dept.getName())
                            .requiredCount(targetCount)
                            .currentCount(possessedCount)
                            .gapLevel(gapLevel)
                            .build());
                }
            }
        }

        // Limit skill gaps to top 5 for overview dashboard
        skillGaps = skillGaps.stream()
                .sorted(Comparator.comparing(DashboardStatsDto.SkillGap::getGapLevel).reversed())
                .limit(5)
                .collect(Collectors.toList());

        // 6. AI Insights: Top Talent Identification
        List<Employee> employees = employeeRepository.findAll();
        List<DashboardStatsDto.TopTalent> topTalents = new ArrayList<>();

        for (Employee emp : employees) {
            List<AssessmentResult> empResults = resultRepository.findByEmployeeId(emp.getId()).stream()
                    .filter(r -> "PASSED".equals(r.getStatus()))
                    .toList();

            if (empResults.isEmpty()) continue;

            double avgScore = empResults.stream()
                    .mapToDouble(AssessmentResult::getPercentage)
                    .average()
                    .orElse(0.0);

            List<EmployeeSkill> empSkills = employeeSkillRepository.findByEmployeeId(emp.getId()).stream()
                    .filter(EmployeeSkill::isVerified)
                    .toList();

            // Filter for high performers
            if (avgScore >= 80.0) {
                topTalents.add(DashboardStatsDto.TopTalent.builder()
                        .employeeName(emp.getFirstName() + " " + emp.getLastName())
                        .departmentName(emp.getDepartment() != null ? emp.getDepartment().getName() : "General")
                        .averageAssessmentScore(avgScore)
                        .verifiedSkillsCount(empSkills.size())
                        .build());
            }
        }

        topTalents.sort((t1, t2) -> Double.compare(t2.getAverageAssessmentScore(), t1.getAverageAssessmentScore()));
        topTalents = topTalents.stream().limit(5).collect(Collectors.toList());

        return DashboardStatsDto.builder()
                .totalEmployees(totalEmployees)
                .totalAssessments(totalAssessments)
                .averageScore(averageScore)
                .completionRate(completionRate)
                .departmentPerformance(deptPerformances)
                .skillDistribution(skillDistribution)
                .proficiencyDistribution(proficiencyDistribution)
                .recentActivity(recentActivities)
                .skillGaps(skillGaps)
                .topTalents(topTalents)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsDto getDepartmentStats(UUID departmentId) {
        // Implement customized filter stats if needed, or return general dashboard stats for fallback
        return getDashboardStats();
    }
}
