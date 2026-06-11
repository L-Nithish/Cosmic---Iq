package com.cosmiciq.controller;

import com.cosmiciq.dto.EmployeeCreateDto;
import com.cosmiciq.dto.EmployeeDto;
import com.cosmiciq.dto.EmployeeUpdateDto;
import com.cosmiciq.dto.SkillAssignmentDto;
import com.cosmiciq.service.EmployeeService;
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
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
@Slf4j
public class EmployeeController {

    private final EmployeeService employeeService;

    @GetMapping
    public ResponseEntity<Page<EmployeeDto>> getEmployees(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) UUID departmentId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) UUID managerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "lastName,asc") String[] sort) {

        log.info("Fetching employees list with search={}, departmentId={}, status={}, managerId={}", search, departmentId, status, managerId);
        
        Sort.Direction direction = Sort.Direction.fromString(sort[1]);
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sort[0]));
        
        Page<EmployeeDto> employees = employeeService.getEmployees(search, departmentId, status, managerId, pageable);
        return ResponseEntity.ok(employees);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmployeeDto> getEmployeeById(@PathVariable UUID id) {
        log.info("Fetching employee profile for ID: {}", id);
        EmployeeDto employee = employeeService.getEmployeeById(id);
        return ResponseEntity.ok(employee);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<EmployeeDto> createEmployee(@Valid @RequestBody EmployeeCreateDto createDto) {
        log.info("Request received to create employee with email: {}", createDto.getEmail());
        EmployeeDto employee = employeeService.createEmployee(createDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(employee);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or #id.toString() == authentication.principal.id.toString()")
    public ResponseEntity<EmployeeDto> updateEmployee(
            @PathVariable UUID id,
            @Valid @RequestBody EmployeeUpdateDto updateDto) {
        log.info("Request received to update employee ID: {}", id);
        EmployeeDto employee = employeeService.updateEmployee(id, updateDto);
        return ResponseEntity.ok(employee);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteEmployee(@PathVariable UUID id) {
        log.info("Request received to delete employee ID: {}", id);
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok(Map.of("message", "Employee soft-deleted successfully"));
    }

    @PostMapping("/{id}/skills")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or #id.toString() == authentication.principal.id.toString()")
    public ResponseEntity<EmployeeDto> assignSkill(
            @PathVariable UUID id,
            @Valid @RequestBody SkillAssignmentDto skillAssignment) {
        log.info("Assigning skill to employee ID: {}", id);
        EmployeeDto employee = employeeService.assignSkill(id, skillAssignment);
        return ResponseEntity.ok(employee);
    }

    @DeleteMapping("/{id}/skills/{skillId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER') or #id.toString() == authentication.principal.id.toString()")
    public ResponseEntity<EmployeeDto> removeSkill(
            @PathVariable UUID id,
            @PathVariable UUID skillId) {
        log.info("Removing skill ID {} from employee ID: {}", skillId, id);
        EmployeeDto employee = employeeService.removeSkill(id, skillId);
        return ResponseEntity.ok(employee);
    }

    @GetMapping("/subordinates/{managerId}")
    public ResponseEntity<List<EmployeeDto>> getSubordinates(@PathVariable UUID managerId) {
        log.info("Fetching subordinates for manager ID: {}", managerId);
        List<EmployeeDto> subordinates = employeeService.getSubordinates(managerId);
        return ResponseEntity.ok(subordinates);
    }
}
