import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceRecord } from './vehicle';

@Injectable({
    providedIn: 'root'
})
export class ServiceRecordService {
    private apiUrl = 'http://localhost:8080/api/services';

    constructor(private http: HttpClient) { }

    getServiceRecords(vehicleId: number): Observable<ServiceRecord[]> {
        return this.http.get<ServiceRecord[]>(`${this.apiUrl}/vehicle/${vehicleId}`);
    }

    addServiceRecord(vehicleId: number, record: ServiceRecord): Observable<ServiceRecord> {
        return this.http.post<ServiceRecord>(`${this.apiUrl}/vehicle/${vehicleId}`, record);
    }

    deleteServiceRecord(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
