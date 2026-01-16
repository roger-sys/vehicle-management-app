package com.example.vehicle.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
public class DashboardStats {
    private long totalVehicles;
    private String latestVehicle;
    private long upcomingServices;
}
