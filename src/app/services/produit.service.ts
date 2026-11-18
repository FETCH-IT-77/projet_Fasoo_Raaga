import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ProduitRequest {
  gammeId: number;
  name: string;
  brand: string;
  category: string;
  description: string;
  imageUrl?: string;
  price?: number;
  stock?: number;
}

interface ProduitResponse {
  id: number;
  gammeId: number;
  name: string;
  brand: string;
  category: string;
  description: string;
  imageUrl: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = 'http://localhost:8080/api/produits';

  constructor(private http: HttpClient) {}

  getAllProduits(): Observable<ProduitResponse[]> {
    return this.http.get<ProduitResponse[]>(this.apiUrl);
  }

  getProduitById(id: number): Observable<ProduitResponse> {
    return this.http.get<ProduitResponse>(`${this.apiUrl}/${id}`);
  }

  getProduitsByGamme(gammeId: number): Observable<ProduitResponse[]> {
    return this.http.get<ProduitResponse[]>(`${this.apiUrl}/gamme/${gammeId}`);
  }

  createProduit(produit: ProduitRequest): Observable<ProduitResponse> {
    return this.http.post<ProduitResponse>(this.apiUrl, produit);
  }

  updateProduit(id: number, produit: ProduitRequest): Observable<ProduitResponse> {
    return this.http.put<ProduitResponse>(`${this.apiUrl}/${id}`, produit);
  }

  deleteProduit(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
