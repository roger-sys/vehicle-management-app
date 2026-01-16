package com.example.vehicle.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "vehicle_inventory")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String make;
    private String model;
    private int year;
    private String licensePlate;
    private String ownerName;
    private String photoUrl;

    @com.fasterxml.jackson.annotation.JsonIgnore
    @jakarta.persistence.OneToOne(mappedBy = "vehicle", cascade = jakarta.persistence.CascadeType.ALL)
    private Insurance insurance;

    @jakarta.persistence.Transient
    private boolean insuranceExpired;
}
