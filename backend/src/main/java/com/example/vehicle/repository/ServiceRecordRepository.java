package com.example.vehicle.repository;

import com.example.vehicle.model.ServiceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServiceRecordRepository extends JpaRepository<ServiceRecord, Long> {
    List<ServiceRecord> findByVehicleId(Long vehicleId);

    @org.springframework.data.jpa.repository.Query("SELECT new com.example.vehicle.dto.VehicleCostStats(CONCAT(v.make, ' ', v.model), SUM(sr.cost)) FROM ServiceRecord sr JOIN sr.vehicle v GROUP BY v.id, v.make, v.model")
    List<com.example.vehicle.dto.VehicleCostStats> findVehicleCostStats();
}
