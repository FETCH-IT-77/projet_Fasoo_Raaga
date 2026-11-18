import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InvitationRequest {
  email: string;
  role: string;
}

export interface InvitationResponse {
  id: number;
  email: string;
  role: string;
  token: string;
  expiresAt: string;
  used: boolean;
}

export interface AcceptInvitationRequest {
  token: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class InvitationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/invitations';

  sendInvitation(request: InvitationRequest): Observable<InvitationResponse> {
    return this.http.post<InvitationResponse>(`${this.apiUrl}/send`, request);
  }

  validateToken(token: string): Observable<InvitationResponse> {
    return this.http.get<InvitationResponse>(`${this.apiUrl}/validate/${token}`);
  }

  acceptInvitation(request: AcceptInvitationRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/accept`, request);
  }

  getInvitations(): Observable<InvitationResponse[]> {
    return this.http.get<InvitationResponse[]>(`${this.apiUrl}`);
  }

  deleteInvitation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
