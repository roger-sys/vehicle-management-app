import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Vehicle, VehicleService, ServiceRecord } from '../../services/vehicle';
import { ServiceRecordService } from '../../services/service-record';

@Component({
    selector: 'app-service-record-list',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './service-record-list.html',
    styleUrl: './service-record-list.css'
})
export class ServiceRecordListComponent implements OnInit {
    vehicles: Vehicle[] = [];
    selectedVehicle: Vehicle | null = null;
    serviceRecords: ServiceRecord[] = [];
    newRecord: ServiceRecord = { date: '', description: '', cost: 0, vehicleId: 0 };
    showForm = false;

    constructor(
        private vehicleService: VehicleService,
        private serviceRecordService: ServiceRecordService
    ) { }

    ngOnInit(): void {
        this.vehicleService.getVehicles().subscribe(data => {
            this.vehicles = data;
        });
    }

    selectVehicle(vehicle: Vehicle): void {
        this.selectedVehicle = vehicle;
        this.loadRecords(vehicle.id!);
        this.newRecord = { date: '', description: '', cost: 0, vehicleId: vehicle.id! };
        this.showForm = false;
    }

    loadRecords(vehicleId: number): void {
        this.serviceRecordService.getServiceRecords(vehicleId).subscribe(data => {
            this.serviceRecords = data;
        });
    }

    addRecord(): void {
        if (this.selectedVehicle) {
            this.serviceRecordService.addServiceRecord(this.selectedVehicle.id!, this.newRecord).subscribe(() => {
                this.loadRecords(this.selectedVehicle!.id!);
                this.showForm = false;
                this.newRecord = { date: '', description: '', cost: 0, vehicleId: this.selectedVehicle!.id! };
            });
        }
    }

    deleteRecord(id: number): void {
        if (confirm('Are you sure you want to delete this record?')) {
            this.serviceRecordService.deleteServiceRecord(id).subscribe(() => {
                if (this.selectedVehicle) {
                    this.loadRecords(this.selectedVehicle.id!);
                }
            });
        }
    }
}
