package com.example.vehicle.controller;

import com.example.vehicle.model.Insurance;
import com.example.vehicle.service.InsuranceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/insurance")
@CrossOrigin(origins = "http://localhost:4200")
public class InsuranceController {

    @Autowired
    private InsuranceService insuranceService;

    @GetMapping("/vehicle/{vehicleId}")
    public ResponseEntity<Insurance> getInsurance(@PathVariable Long vehicleId) {
        return insuranceService.getInsuranceByVehicleId(vehicleId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/vehicle/{vehicleId}")
    public Insurance addInsurance(@PathVariable Long vehicleId, @RequestBody Insurance insurance) {
        return insuranceService.addOrUpdateInsurance(vehicleId, insurance);
    }
}
