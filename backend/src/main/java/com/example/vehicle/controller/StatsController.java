package com.example.vehicle.controller;

import com.example.vehicle.dto.DashboardStats;
import com.example.vehicle.model.Vehicle;
import com.example.vehicle.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/stats")
@CrossOrigin(origins = "http://localhost:4200")
public class StatsController {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private com.example.vehicle.repository.ServiceRecordRepository serviceRecordRepository;

    @GetMapping
    public DashboardStats getStats() {
        long total = vehicleRepository.count();
        List<Vehicle> all = vehicleRepository.findAll();
        String latest = "None";
        if (!all.isEmpty()) {
            Vehicle v = all.get(all.size() - 1);
            latest = v.getMake() + " " + v.getModel();
        }
        // Mock logic for upcoming services: Vehicles with ID > 0 (just to show a
        // number)
        // In a real app, we'd query service records.
        long upcoming = total > 0 ? total / 2 : 0;
        return new DashboardStats(total, latest, upcoming);
    }

    @GetMapping("/costs")
    public List<com.example.vehicle.dto.VehicleCostStats> getCostStats() {
        return serviceRecordRepository.findVehicleCostStats();
    }
}
