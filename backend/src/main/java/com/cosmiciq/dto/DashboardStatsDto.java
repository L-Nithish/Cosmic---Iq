package com.cosmiciq.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDto {
    private long totalEmployees;
    private long totalAssessments;
    private double averageScore;
    private double completionRate;
    private List<DeptPerformance> departmentPerformance;
    private Map<String, Long> skillDistribution;
    private Map<String, Long> proficiencyDistribution;
    private List<RecentActivity> recentActivity;
    private List<SkillGap> skillGaps;
    private List<TopTalent> topTalents;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class DeptPerformance {
        private String departmentName;
        private long employeeCount;
        private double averageScore;
        private double completionRate;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RecentActivity {
        private String employeeName;
        private String action; // e.g. Completed 'React Hooks Test'
        private String result; // e.g. Passed (90%) or Assigned
        private String timeAgo;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SkillGap {
        private String skillName;
        private String departmentName;
        private long requiredCount;
        private long currentCount;
        private String gapLevel; // HIGH, MEDIUM, LOW
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TopTalent {
        private String employeeName;
        private String departmentName;
        private double averageAssessmentScore;
        private int verifiedSkillsCount;
    }
}
