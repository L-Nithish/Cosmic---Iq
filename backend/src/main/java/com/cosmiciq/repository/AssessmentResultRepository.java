package com.cosmiciq.repository;

import com.cosmiciq.entity.AssessmentResult;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.UUID;

@Repository
public interface AssessmentResultRepository extends JpaRepository<AssessmentResult, UUID> {
    List<AssessmentResult> findByEmployeeId(UUID employeeId);
    List<AssessmentResult> findByAssessmentId(UUID assessmentId);
    Page<AssessmentResult> findByEmployeeId(UUID employeeId, Pageable pageable);
    
    @Query("SELECT AVG(ar.percentage) FROM AssessmentResult ar WHERE ar.status = 'PASSED' OR ar.status = 'FAILED'")
    Double getAverageScore();

    @Query("SELECT COUNT(ar) FROM AssessmentResult ar WHERE ar.status = 'PASSED' OR ar.status = 'FAILED'")
    long countCompletedAssessments();
}
