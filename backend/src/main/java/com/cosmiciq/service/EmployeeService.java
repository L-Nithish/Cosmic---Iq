package com.cosmiciq.service;

import com.cosmiciq.dto.EmployeeCreateDto;
import com.cosmiciq.dto.EmployeeDto;
import com.cosmiciq.dto.EmployeeUpdateDto;
import com.cosmiciq.dto.SkillAssignmentDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.UUID;

public interface EmployeeService {
    Page<EmployeeDto> getEmployees(String search, UUID departmentId, String status, UUID managerId, Pageable pageable);
    EmployeeDto getEmployeeById(UUID id);
    EmployeeDto createEmployee(EmployeeCreateDto createDto);
    EmployeeDto updateEmployee(UUID id, EmployeeUpdateDto updateDto);
    void deleteEmployee(UUID id);
    EmployeeDto assignSkill(UUID id, SkillAssignmentDto skillAssignment);
    EmployeeDto removeSkill(UUID employeeId, UUID skillId);
    List<EmployeeDto> getSubordinates(UUID managerId);
}
