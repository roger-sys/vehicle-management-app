import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Vehicle {
  id?: number;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  ownerName: string;
  photoUrl?: string;
  insuranceExpired?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = 'http://localhost:8080/api/vehicles';

  constructor(private http: HttpClient) { }

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.apiUrl);
  }

  getVehicle(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }

  createVehicle(vehicle: Vehicle, file?: File): Observable<Vehicle> {
    const formData = new FormData();
    formData.append('vehicle', new Blob([JSON.stringify(vehicle)], { type: 'application/json' }));
    if (file) {
      formData.append('file', file);
    }
    return this.http.post<Vehicle>(this.apiUrl, formData);
  }

  updateVehicle(id: number, vehicle: Vehicle, file?: File): Observable<Vehicle> {
    const formData = new FormData();
    formData.append('vehicle', new Blob([JSON.stringify(vehicle)], { type: 'application/json' }));
    if (file) {
      formData.append('file', file);
    }
    return this.http.put<Vehicle>(`${this.apiUrl}/${id}`, formData);
  }

  deleteVehicle(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>('http://localhost:8080/api/stats');
  }

  exportVehicles(): void {
    window.open(`${this.apiUrl}/export`, '_blank');
  }
}

export interface DashboardStats {
  totalVehicles: number;
  latestVehicle: string;
  upcomingServices: number;
}

export interface ServiceRecord {
  id?: number;
  date: string;
  description: string;
  cost: number;
  vehicleId: number;
}

export interface Insurance {
  id?: number;
  provider: string;
  policyNumber: string;
  expiryDate: string;
  vehicleId: number;
}
