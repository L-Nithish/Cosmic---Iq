package com.cosmiciq.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.Map;
import java.util.UUID;

@Entity
@Table(name = "analytics_snapshots")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyticsSnapshot {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "snapshot_date", unique = true, nullable = false)
    @Builder.Default
    private LocalDate snapshotDate = LocalDate.now();

    @Column(name = "total_employees", nullable = false)
    private int totalEmployees;

    @Column(name = "total_assessments", nullable = false)
    private int totalAssessments;

    @Column(name = "average_score", nullable = false)
    private double averageScore;

    @Column(name = "completion_rate", nullable = false)
    private double completionRate;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "department_metrics", nullable = false, columnDefinition = "jsonb")
    private Map<String, Object> departmentMetrics;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "skill_distribution", nullable = false, columnDefinition = "jsonb")
    private Map<String, Object> skillDistribution;

    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = OffsetDateTime.now();
    }
}
