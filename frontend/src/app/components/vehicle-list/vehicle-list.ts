import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Vehicle, VehicleService, DashboardStats } from '../../services/vehicle';

import { FormsModule } from '@angular/forms';
import { DashboardChartsComponent } from '../dashboard/dashboard-charts';

@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, DashboardChartsComponent],
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.css'
})
export class VehicleListComponent implements OnInit {
  vehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];
  stats: DashboardStats | null = null;
  searchTerm: string = '';

  constructor(private vehicleService: VehicleService) { }

  ngOnInit(): void {
    this.loadVehicles();
    this.loadStats();
  }

  loadStats(): void {
    this.vehicleService.getStats().subscribe(data => {
      this.stats = data;
    });
  }

  loadVehicles(): void {
    this.vehicleService.getVehicles().subscribe(data => {
      this.vehicles = data;
      this.filterVehicles();
    });
  }

  filterVehicles(): void {
    if (!this.searchTerm) {
      this.filteredVehicles = this.vehicles;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredVehicles = this.vehicles.filter(vehicle =>
      vehicle.make.toLowerCase().includes(term) ||
      vehicle.model.toLowerCase().includes(term) ||
      vehicle.year.toString().includes(term) ||
      vehicle.licensePlate.toLowerCase().includes(term)
    );
  }

  deleteVehicle(id: number): void {
    if (confirm('Are you sure you want to delete this vehicle?')) {
      this.vehicleService.deleteVehicle(id).subscribe(() => {
        this.loadVehicles();
      });
    }
  }

  exportData(): void {
    this.vehicleService.exportVehicles();
  }
}
