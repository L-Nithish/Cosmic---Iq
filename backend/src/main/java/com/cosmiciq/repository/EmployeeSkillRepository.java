package com.cosmiciq.repository;

import com.cosmiciq.entity.EmployeeSkill;
import com.cosmiciq.entity.EmployeeSkillId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface EmployeeSkillRepository extends JpaRepository<EmployeeSkill, EmployeeSkillId> {
    List<EmployeeSkill> findByEmployeeId(UUID employeeId);
    List<EmployeeSkill> findBySkillId(UUID skillId);
    void deleteByEmployeeId(UUID employeeId);
}
