package com.example.vehicle.service;

import com.example.vehicle.model.ServiceRecord;
import com.example.vehicle.model.Vehicle;
import com.example.vehicle.repository.ServiceRecordRepository;
import com.example.vehicle.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceRecordService {

    @Autowired
    private ServiceRecordRepository serviceRecordRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    public List<ServiceRecord> getServiceRecordsByVehicleId(Long vehicleId) {
        return serviceRecordRepository.findByVehicleId(vehicleId);
    }

    public ServiceRecord addServiceRecord(Long vehicleId, ServiceRecord record) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
        record.setVehicle(vehicle);
        return serviceRecordRepository.save(record);
    }

    public void deleteServiceRecord(Long id) {
        serviceRecordRepository.deleteById(id);
    }
}
