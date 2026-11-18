import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-employe',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './employe.html',
  styleUrl: './employe.css'
})
export class EmployeComponent {
  private router = inject(Router);
 // private authService = inject(AuthService);

 public authService = inject(AuthService);
  private navService = inject(NavigationService);

  // Navigation synchronisée avec les routes
  activeTab = signal('dashboard');

  userRole = this.authService.userRole;
  userNom = this.authService.userNom;

  // Rôles à accès restreint : Accueil, Gammes, Promotions, Déconnexion uniquement
  isRestrictedRole = computed(() =>
    ['comptable', 'responsable', 'employé', 'secretaire', 'client'].includes(this.userRole())
  );

  constructor() {
    // Initialiser l'onglet actif en fonction de l'URL
    const currentPath = this.router.url.split('/').pop();
    const allowedTabs = this.isRestrictedRole()
      ? ['gammes', 'promotions']
      : ['dashboard', 'gammes', 'promotions', 'equipe', 'implantations'];

    if (currentPath && allowedTabs.includes(currentPath)) {
      this.activeTab.set(currentPath);
    } else if (this.isRestrictedRole()) {
      // Les rôles restreints n'ont pas accès au dashboard : rediriger vers gammes
      this.activeTab.set('gammes');
      this.router.navigate(['/employe', 'gammes']);
    }
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
    this.router.navigate(['/employe', tab]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
