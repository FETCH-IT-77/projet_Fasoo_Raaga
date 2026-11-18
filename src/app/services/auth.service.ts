import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  nom?: string;
}

interface User {
  email: string;
  role: 'ADMIN' | 'EMPLOYE' | 'CLIENT' | 'COMPTABLE' | 'RESPONSABLE' | 'SECRETAIRE';
  nom?: string;
}

interface AuthResponse {
  token: string;
  tokenType?: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  isLoggedIn = signal(false);
  userRole = signal<'admin' | 'employé' | 'client' | 'comptable' | 'responsable' | 'secretaire'>('client');
  userEmail = signal<string>('');
  userNom = signal<string>('');

  constructor(private router: Router, private http: HttpClient) {
    // Vérifier si un token existe au démarrage
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const email = localStorage.getItem('email');
    const nom = localStorage.getItem('nom');

    if (token && role) {
      this.isLoggedIn.set(true);
      this.userRole.set(role.toLowerCase() as 'admin' | 'employé' | 'client' | 'comptable' | 'responsable' | 'secretaire');
      this.userEmail.set(email || '');
      this.userNom.set(nom || '');
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    console.log('Tentative de login avec:', { email, password });
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password });
  }

  register(email: string, password: string, nom?: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, { email, password, nom });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('email');
    localStorage.removeItem('nom');
    this.isLoggedIn.set(false);
    this.userRole.set('client');
    this.userEmail.set('');
    this.userNom.set('');
    this.router.navigate(['/']);
  }

  setAuthData(response: AuthResponse) {
    localStorage.setItem('token', response.token);
    localStorage.setItem('role', response.user.role);
    localStorage.setItem('email', response.user.email);
    localStorage.setItem('nom', response.user.nom || '');
    this.isLoggedIn.set(true);
    this.userRole.set(response.user.role.toLowerCase() as 'admin' | 'employé' | 'client' | 'comptable' | 'responsable' | 'secretaire');
    this.userEmail.set(response.user.email);
    this.userNom.set(response.user.nom || '');
  }
}
