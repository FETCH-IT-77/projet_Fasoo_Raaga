import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InvitationService, AcceptInvitationRequest } from '../../services/invitation.service';

@Component({
  selector: 'app-invitation',
  imports: [CommonModule, FormsModule],
  templateUrl: './invitation.html',
  styleUrl: './invitation.css'
})
export class InvitationComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private invitationService = inject(InvitationService);

  token = '';
  email = '';
  role = '';
  password = '';
  confirmPassword = '';
  isLoading = false;
  error = '';
  success = false;

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.token) {
      this.error = 'Token d\'invitation manquant';
      return;
    }

    this.validateToken();
  }

  validateToken() {
    this.isLoading = true;
    this.invitationService.validateToken(this.token).subscribe({
      next: (response) => {
        this.email = response.email;
        this.role = response.role;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error validating token:', err);
        this.error = 'Lien d\'invitation invalide ou expiré';
        this.isLoading = false;
      }
    });
  }

  acceptInvitation(event: Event) {
    event.preventDefault();

    if (!this.password || !this.confirmPassword) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = 'Les mots de passe ne correspondent pas';
      return;
    }

    if (this.password.length < 6) {
      this.error = 'Le mot de passe doit contenir au moins 6 caractères';
      return;
    }

    this.isLoading = true;
    const request: AcceptInvitationRequest = {
      token: this.token,
      password: this.password
    };

    this.invitationService.acceptInvitation(request).subscribe({
      next: () => {
        this.success = true;
        this.isLoading = false;
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (err) => {
        console.error('Error accepting invitation:', err);
        this.error = 'Erreur lors de l\'acceptation de l\'invitation';
        this.isLoading = false;
      }
    });
  }
}
