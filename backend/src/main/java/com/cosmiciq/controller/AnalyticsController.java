package com.cosmiciq.controller;

import com.cosmiciq.dto.DashboardStatsDto;
import com.cosmiciq.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
@Slf4j
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        log.info("Fetching real-time dashboard analytics metrics...");
        DashboardStatsDto stats = analyticsService.getDashboardStats();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/department/{departmentId}")
    public ResponseEntity<DashboardStatsDto> getDepartmentStats(@PathVariable UUID departmentId) {
        log.info("Fetching department-specific metrics for ID: {}", departmentId);
        DashboardStatsDto stats = analyticsService.getDepartmentStats(departmentId);
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/insights")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<DashboardStatsDto> getAiInsights() {
        log.info("Request received for AI workforce insights...");
        DashboardStatsDto stats = analyticsService.getDashboardStats(); // insights are nested inside DTO
        return ResponseEntity.ok(stats);
    }
}
