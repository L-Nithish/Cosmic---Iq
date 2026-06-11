package com.cosmiciq.service;

import com.cosmiciq.dto.DashboardStatsDto;
import java.util.UUID;

public interface AnalyticsService {
    DashboardStatsDto getDashboardStats();
    DashboardStatsDto getDepartmentStats(UUID departmentId);
}
