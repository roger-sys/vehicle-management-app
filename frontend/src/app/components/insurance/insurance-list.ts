import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Vehicle, VehicleService, Insurance } from '../../services/vehicle';
import { InsuranceService } from '../../services/insurance';

@Component({
    selector: 'app-insurance-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './insurance-list.html',
    styleUrl: './insurance-list.css'
})
export class InsuranceListComponent implements OnInit {
    vehicles: Vehicle[] = [];
    selectedVehicle: Vehicle | null = null;
    insurance: Insurance | null = null;
    editMode = false;
    formData: Insurance = { provider: '', policyNumber: '', expiryDate: '', vehicleId: 0 };

    constructor(
        private vehicleService: VehicleService,
        private insuranceService: InsuranceService
    ) { }

    ngOnInit(): void {
        this.vehicleService.getVehicles().subscribe(data => {
            this.vehicles = data;
        });
    }

    selectVehicle(vehicle: Vehicle): void {
        this.selectedVehicle = vehicle;
        this.loadInsurance(vehicle.id!);
        this.editMode = false;
    }

    loadInsurance(vehicleId: number): void {
        this.insuranceService.getInsurance(vehicleId).subscribe({
            next: (data) => {
                this.insurance = data;
                this.formData = { ...data };
            },
            error: () => {
                this.insurance = null;
                this.formData = { provider: '', policyNumber: '', expiryDate: '', vehicleId: vehicleId };
            }
        });
    }

    startEdit(): void {
        this.editMode = true;
        if (!this.insurance) {
            this.formData = { provider: '', policyNumber: '', expiryDate: '', vehicleId: this.selectedVehicle!.id! };
        }
    }

    saveInsurance(): void {
        if (this.selectedVehicle) {
            this.insuranceService.saveInsurance(this.selectedVehicle.id!, this.formData).subscribe(data => {
                this.insurance = data;
                this.editMode = false;
            });
        }
    }
}
