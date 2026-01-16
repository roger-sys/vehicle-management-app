package com.example.vehicle.controller;

import com.example.vehicle.model.ServiceRecord;
import com.example.vehicle.service.ServiceRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "http://localhost:4200")
public class ServiceRecordController {

    @Autowired
    private ServiceRecordService serviceRecordService;

    @GetMapping("/vehicle/{vehicleId}")
    public List<ServiceRecord> getServiceRecords(@PathVariable Long vehicleId) {
        return serviceRecordService.getServiceRecordsByVehicleId(vehicleId);
    }

    @PostMapping("/vehicle/{vehicleId}")
    public ServiceRecord addServiceRecord(@PathVariable Long vehicleId, @RequestBody ServiceRecord record) {
        return serviceRecordService.addServiceRecord(vehicleId, record);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteServiceRecord(@PathVariable Long id) {
        serviceRecordService.deleteServiceRecord(id);
        return ResponseEntity.noContent().build();
    }
}
