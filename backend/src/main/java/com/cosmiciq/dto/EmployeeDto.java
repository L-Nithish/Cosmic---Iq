package com.cosmiciq.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDto {
    private UUID id;
    private UUID userId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String jobTitle;
    private UUID departmentId;
    private String departmentName;
    private UUID managerId;
    private String managerName;
    private LocalDate hireDate;
    private String status;
    private List<EmployeeSkillDto> skills;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EmployeeSkillDto {
        private UUID skillId;
        private String skillName;
        private String skillCategory;
        private String proficiencyLevel;
        private double yearsOfExperience;
        private boolean verified;
    }
}
