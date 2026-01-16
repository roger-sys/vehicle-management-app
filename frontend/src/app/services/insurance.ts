import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Insurance } from './vehicle';

@Injectable({
    providedIn: 'root'
})
export class InsuranceService {
    private apiUrl = 'http://localhost:8080/api/insurance';

    constructor(private http: HttpClient) { }

    getInsurance(vehicleId: number): Observable<Insurance> {
        return this.http.get<Insurance>(`${this.apiUrl}/vehicle/${vehicleId}`);
    }

    saveInsurance(vehicleId: number, insurance: Insurance): Observable<Insurance> {
        return this.http.post<Insurance>(`${this.apiUrl}/vehicle/${vehicleId}`, insurance);
    }
}
