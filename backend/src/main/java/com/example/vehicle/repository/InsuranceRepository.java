package com.example.vehicle.repository;

import com.example.vehicle.model.Insurance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface InsuranceRepository extends JpaRepository<Insurance, Long> {
    Optional<Insurance> findByVehicleId(Long vehicleId);
}
