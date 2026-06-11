package com.cosmiciq.service;

import com.cosmiciq.dto.EmployeeCreateDto;
import com.cosmiciq.dto.EmployeeDto;
import com.cosmiciq.dto.EmployeeUpdateDto;
import com.cosmiciq.dto.SkillAssignmentDto;
import com.cosmiciq.entity.*;
import com.cosmiciq.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import jakarta.persistence.criteria.Predicate;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final SkillRepository skillRepository;
    private final EmployeeSkillRepository employeeSkillRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional(readOnly = true)
    public Page<EmployeeDto> getEmployees(String search, UUID departmentId, String status, UUID managerId, Pageable pageable) {
        Specification<Employee> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (search != null && !search.trim().isEmpty()) {
                String likePattern = "%" + search.trim().toLowerCase() + "%";
                Predicate searchPredicate = cb.or(
                        cb.like(cb.lower(root.get("firstName")), likePattern),
                        cb.like(cb.lower(root.get("lastName")), likePattern),
                        cb.like(cb.lower(root.get("email")), likePattern),
                        cb.like(cb.lower(root.get("jobTitle")), likePattern)
                );
                predicates.add(searchPredicate);
            }

            if (departmentId != null) {
                predicates.add(cb.equal(root.get("department").get("id"), departmentId));
            }

            if (status != null && !status.trim().isEmpty()) {
                predicates.add(cb.equal(root.get("status"), status));
            }

            if (managerId != null) {
                predicates.add(cb.equal(root.get("manager").get("id"), managerId));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return employeeRepository.findAll(spec, pageable).map(this::convertToDto);
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeDto getEmployeeById(UUID id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
        return convertToDto(employee);
    }

    @Override
    @Transactional
    public EmployeeDto createEmployee(EmployeeCreateDto createDto) {
        if (employeeRepository.existsByEmail(createDto.getEmail())) {
            throw new RuntimeException("Email is already in use");
        }

        User user = null;
        if (createDto.isCreateAccount()) {
            String roleName = createDto.getRole() != null ? createDto.getRole() : "ROLE_EMPLOYEE";
            Role role = roleRepository.findByName(roleName)
                    .orElseGet(() -> roleRepository.save(Role.builder()
                            .name(roleName)
                            .description("Auto-generated role " + roleName)
                            .build()));

            user = User.builder()
                    .email(createDto.getEmail())
                    .password(passwordEncoder.encode(createDto.getPassword() != null ? createDto.getPassword() : "Password123"))
                    .role(role)
                    .isActive(true)
                    .build();
            user = userRepository.save(user);
        }

        Department department = null;
        if (createDto.getDepartmentId() != null) {
            department = departmentRepository.findById(createDto.getDepartmentId()).orElse(null);
        }

        Employee manager = null;
        if (createDto.getManagerId() != null) {
            manager = employeeRepository.findById(createDto.getManagerId()).orElse(null);
        }

        Employee employee = Employee.builder()
                .user(user)
                .firstName(createDto.getFirstName())
                .lastName(createDto.getLastName())
                .email(createDto.getEmail())
                .phone(createDto.getPhone())
                .jobTitle(createDto.getJobTitle())
                .department(department)
                .manager(manager)
                .hireDate(LocalDate.now())
                .status("ACTIVE")
                .build();

        Employee saved = employeeRepository.save(employee);
        log.info("Created new employee profile: {}", saved.getEmail());
        return convertToDto(saved);
    }

    @Override
    @Transactional
    public EmployeeDto updateEmployee(UUID id, EmployeeUpdateDto updateDto) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));

        Department department = null;
        if (updateDto.getDepartmentId() != null) {
            department = departmentRepository.findById(updateDto.getDepartmentId()).orElse(null);
        }

        Employee manager = null;
        if (updateDto.getManagerId() != null) {
            manager = employeeRepository.findById(updateDto.getManagerId()).orElse(null);
        }

        employee.setFirstName(updateDto.getFirstName());
        employee.setLastName(updateDto.getLastName());
        employee.setPhone(updateDto.getPhone());
        employee.setJobTitle(updateDto.getJobTitle());
        employee.setDepartment(department);
        employee.setManager(manager);
        employee.setStatus(updateDto.getStatus());

        // Sync associated User account status
        if (employee.getUser() != null) {
            employee.getUser().setActive("ACTIVE".equalsIgnoreCase(updateDto.getStatus()));
            userRepository.save(employee.getUser());
        }

        Employee saved = employeeRepository.save(employee);
        log.info("Updated employee profile: {}", saved.getEmail());
        return convertToDto(saved);
    }

    @Override
    @Transactional
    public void deleteEmployee(UUID id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
        
        // Soft delete: turn active status to INACTIVE
        employee.setStatus("INACTIVE");
        if (employee.getUser() != null) {
            employee.getUser().setActive(false);
            userRepository.save(employee.getUser());
        }
        employeeRepository.save(employee);
        log.info("Soft-deleted employee: {}", employee.getEmail());
    }

    @Override
    @Transactional
    public EmployeeDto assignSkill(UUID id, SkillAssignmentDto skillAssignment) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + id));
        Skill skill = skillRepository.findById(skillAssignment.getSkillId())
                .orElseThrow(() -> new RuntimeException("Skill not found with id: " + skillAssignment.getSkillId()));

        EmployeeSkillId key = new EmployeeSkillId(employee.getId(), skill.getId());
        EmployeeSkill es = EmployeeSkill.builder()
                .id(key)
                .employee(employee)
                .skill(skill)
                .proficiencyLevel(skillAssignment.getProficiencyLevel())
                .yearsOfExperience(skillAssignment.getYearsOfExperience())
                .verified(skillAssignment.isVerified())
                .build();

        employeeSkillRepository.save(es);
        log.info("Assigned skill {} to employee {}", skill.getName(), employee.getEmail());
        return convertToDto(employee);
    }

    @Override
    @Transactional
    public EmployeeDto removeSkill(UUID employeeId, UUID skillId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));
        EmployeeSkillId key = new EmployeeSkillId(employeeId, skillId);
        
        employeeSkillRepository.deleteById(key);
        log.info("Removed skill ID {} from employee {}", skillId, employee.getEmail());
        return convertToDto(employee);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDto> getSubordinates(UUID managerId) {
        return employeeRepository.findByManagerId(managerId).stream()
                .map(this::convertToDto)
                .toList();
    }

    private EmployeeDto convertToDto(Employee employee) {
        if (employee == null) return null;
        List<EmployeeSkill> employeeSkills = employeeSkillRepository.findByEmployeeId(employee.getId());
        List<EmployeeDto.EmployeeSkillDto> skills = employeeSkills.stream()
                .map(es -> EmployeeDto.EmployeeSkillDto.builder()
                        .skillId(es.getSkill().getId())
                        .skillName(es.getSkill().getName())
                        .skillCategory(es.getSkill().getCategory())
                        .proficiencyLevel(es.getProficiencyLevel())
                        .yearsOfExperience(es.getYearsOfExperience())
                        .verified(es.isVerified())
                        .build())
                .toList();

        return EmployeeDto.builder()
                .id(employee.getId())
                .userId(employee.getUser() != null ? employee.getUser().getId() : null)
                .firstName(employee.getFirstName())
                .lastName(employee.getLastName())
                .email(employee.getEmail())
                .phone(employee.getPhone())
                .jobTitle(employee.getJobTitle())
                .departmentId(employee.getDepartment() != null ? employee.getDepartment().getId() : null)
                .departmentName(employee.getDepartment() != null ? employee.getDepartment().getName() : null)
                .managerId(employee.getManager() != null ? employee.getManager().getId() : null)
                .managerName(employee.getManager() != null ? (employee.getManager().getFirstName() + " " + employee.getManager().getLastName()) : null)
                .hireDate(employee.getHireDate())
                .status(employee.getStatus())
                .skills(skills)
                .build();
    }
}
