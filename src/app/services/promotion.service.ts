import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface PromotionRequest {
  name: string;
  discount: string;
  description: string;
  imageUrl?: string;
  startDate: string;
  endDate: string;
}

interface PromotionResponse {
  id: number;
  name: string;
  discount: string;
  description: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class PromotionService {
  private apiUrl = 'http://localhost:8080/api/promotions';

  constructor(private http: HttpClient) {}

  getActivePromotions(): Observable<PromotionResponse[]> {
    return this.http.get<PromotionResponse[]>(this.apiUrl);
  }

  getPromotionById(id: number): Observable<PromotionResponse> {
    return this.http.get<PromotionResponse>(`${this.apiUrl}/${id}`);
  }

  createPromotion(promotion: PromotionRequest): Observable<PromotionResponse> {
    return this.http.post<PromotionResponse>(this.apiUrl, promotion);
  }

  updatePromotion(id: number, promotion: PromotionRequest): Observable<PromotionResponse> {
    return this.http.put<PromotionResponse>(`${this.apiUrl}/${id}`, promotion);
  }

  deletePromotion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
