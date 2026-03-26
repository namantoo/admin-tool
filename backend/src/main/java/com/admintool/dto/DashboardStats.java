package com.admintool.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStats {
    private long totalUsers;
    private long activeUsers;
    private long adminUsers;
    private long newUsersThisMonth;
}
