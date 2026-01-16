package com.example.vehicle.service;

import com.example.vehicle.model.Insurance;
import com.example.vehicle.model.Vehicle;
import com.example.vehicle.repository.InsuranceRepository;
import com.example.vehicle.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class InsuranceService {

    @Autowired
    private InsuranceRepository insuranceRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    public Optional<Insurance> getInsuranceByVehicleId(Long vehicleId) {
        return insuranceRepository.findByVehicleId(vehicleId);
    }

    public Insurance addOrUpdateInsurance(Long vehicleId, Insurance insurance) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));

        Optional<Insurance> existing = insuranceRepository.findByVehicleId(vehicleId);
        if (existing.isPresent()) {
            Insurance current = existing.get();
            current.setProvider(insurance.getProvider());
            current.setPolicyNumber(insurance.getPolicyNumber());
            current.setExpiryDate(insurance.getExpiryDate());
            return insuranceRepository.save(current);
        } else {
            insurance.setVehicle(vehicle);
            return insuranceRepository.save(insurance);
        }
    }
}
