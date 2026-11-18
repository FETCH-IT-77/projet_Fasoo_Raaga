import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface GammeRequest {
  name: string;
  description: string;
  imageUrl?: string;
}

interface GammeResponse {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

interface GammeDetailResponse extends GammeResponse {
  produits: any[];
}

@Injectable({
  providedIn: 'root'
})
export class GammeService {
  private apiUrl = 'http://localhost:8080/api/gammes';

  constructor(private http: HttpClient) {}

  getAllGammes(): Observable<GammeResponse[]> {
    return this.http.get<GammeResponse[]>(this.apiUrl);
  }

  getGammeById(id: number): Observable<GammeDetailResponse> {
    return this.http.get<GammeDetailResponse>(`${this.apiUrl}/${id}`);
  }

  createGamme(gamme: GammeRequest): Observable<GammeResponse> {
    return this.http.post<GammeResponse>(this.apiUrl, gamme);
  }

  updateGamme(id: number, gamme: GammeRequest): Observable<GammeResponse> {
    return this.http.put<GammeResponse>(`${this.apiUrl}/${id}`, gamme);
  }

  deleteGamme(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
