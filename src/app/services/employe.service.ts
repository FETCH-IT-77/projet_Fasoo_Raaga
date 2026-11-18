import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface EmployeRequest {
  nom: string;
  mail: string;
  poste: string;
  password?: string;
}

interface EmployeResponse {
  id: number;
  nom: string;
  mail: string;
  poste: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeService {
  private apiUrl = 'http://localhost:8080/api/employes';

  constructor(private http: HttpClient) {}

  getAllEmployes(): Observable<EmployeResponse[]> {
    return this.http.get<EmployeResponse[]>(this.apiUrl);
  }

  getEmployeById(id: number): Observable<EmployeResponse> {
    return this.http.get<EmployeResponse>(`${this.apiUrl}/${id}`);
  }

  createEmploye(employe: EmployeRequest): Observable<EmployeResponse> {
    return this.http.post<EmployeResponse>(this.apiUrl, employe);
  }

  updateEmploye(id: number, employe: EmployeRequest): Observable<EmployeResponse> {
    return this.http.put<EmployeResponse>(`${this.apiUrl}/${id}`, employe);
  }

  deleteEmploye(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
