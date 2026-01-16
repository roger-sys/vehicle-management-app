package com.example.vehicle.controller;

import com.example.vehicle.model.Vehicle;
import com.example.vehicle.service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
@CrossOrigin(origins = "http://localhost:4200")
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    @Autowired
    private com.example.vehicle.service.FileStorageService fileStorageService;

    @GetMapping
    public List<Vehicle> getAllVehicles() {
        return vehicleService.getAllVehicles();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> getVehicleById(@PathVariable Long id) {
        return vehicleService.getVehicleById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping(consumes = { org.springframework.http.MediaType.MULTIPART_FORM_DATA_VALUE })
    public Vehicle createVehicle(@RequestPart("vehicle") Vehicle vehicle,
            @RequestPart(value = "file", required = false) org.springframework.web.multipart.MultipartFile file) {
        if (file != null && !file.isEmpty()) {
            String fileName = fileStorageService.storeFile(file);
            vehicle.setPhotoUrl("/uploads/" + fileName);
        }
        return vehicleService.createVehicle(vehicle);
    }

    @PutMapping(value = "/{id}", consumes = { org.springframework.http.MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<Vehicle> updateVehicle(@PathVariable Long id,
            @RequestPart("vehicle") Vehicle vehicleDetails,
            @RequestPart(value = "file", required = false) org.springframework.web.multipart.MultipartFile file) {
        try {
            if (file != null && !file.isEmpty()) {
                String fileName = fileStorageService.storeFile(file);
                vehicleDetails.setPhotoUrl("/uploads/" + fileName);
            }
            Vehicle updatedVehicle = vehicleService.updateVehicle(id, vehicleDetails);
            return ResponseEntity.ok(updatedVehicle);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
        try {
            vehicleService.deleteVehicle(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/export")
    public ResponseEntity<org.springframework.core.io.Resource> exportVehicles() {
        List<Vehicle> vehicles = vehicleService.getAllVehicles();
        StringBuilder csv = new StringBuilder();
        csv.append("ID,Make,Model,Year,License Plate,Owner Name\n");
        for (Vehicle v : vehicles) {
            csv.append(v.getId()).append(",")
                    .append(v.getMake()).append(",")
                    .append(v.getModel()).append(",")
                    .append(v.getYear()).append(",")
                    .append(v.getLicensePlate()).append(",")
                    .append(v.getOwnerName()).append("\n");
        }

        org.springframework.core.io.ByteArrayResource resource = new org.springframework.core.io.ByteArrayResource(
                csv.toString().getBytes());

        return ResponseEntity.ok()
                .header(org.springframework.http.HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=vehicles.csv")
                .contentType(org.springframework.http.MediaType.parseMediaType("text/csv"))
                .body(resource);
    }
}
