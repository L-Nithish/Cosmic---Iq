package com.cosmiciq.repository;

import com.cosmiciq.entity.AnalyticsSnapshot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface AnalyticsSnapshotRepository extends JpaRepository<AnalyticsSnapshot, UUID> {
    Optional<AnalyticsSnapshot> findBySnapshotDate(LocalDate date);
    
    @Query("SELECT s FROM AnalyticsSnapshot s ORDER BY s.snapshotDate ASC")
    List<AnalyticsSnapshot> findAllOrderedByDate();
}
