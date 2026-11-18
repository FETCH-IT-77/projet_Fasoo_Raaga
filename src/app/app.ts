import { Component, OnInit, OnDestroy, signal, computed, HostListener, ElementRef, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from './services/auth.service';
import { NavigationService } from './services/navigation.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  currentSlide = signal(0);
  isMenuOpen = signal(false);
  isDropdownOpen = signal(false);
  isPageLoaded = signal(false);
  isLoaderVisible = signal(true);
  showcaseOffset = signal(0);

  // Rôles: 'admin', 'employé', 'client'
  private authService = inject(AuthService);
  private navService = inject(NavigationService);

  userRole = this.authService.userRole;
  isLoggedIn = this.authService.isLoggedIn;
  currentPage = this.navService.currentPage;

  canConnect = computed(() => !this.isLoggedIn());

  private intervalId: any;

  private router = inject(Router);
  isEmployeeRoute = signal(false);

  constructor(private eRef: ElementRef) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isEmployeeRoute.set(event.url.includes('/employe'));
    });
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const section = document.getElementById('produits');
    if (!section) {
      this.showcaseOffset.set(0);
      return;
    }
    const rect = section.getBoundingClientRect();
    const distance = rect.top + rect.height / 2 - window.innerHeight / 2;
    const offset = Math.max(-90, Math.min(90, distance * 0.15));
    this.showcaseOffset.set(offset);
  }

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    // Si le clic est en dehors de la navbar, fermer le dropdown
    const clickedInside = this.eRef.nativeElement.querySelector('.nav-dropdown-wrapper')?.contains(event.target);
    if (!clickedInside) {
      this.isDropdownOpen.set(false);
    }
  }

  slides = [
    {
      image: 'Jadida%20Culinary%20Showcase%20with%20Smiling%20Host.png',
      title: 'Jadida Culinary Show',
      subtitle: 'Découvrez l\'excellence culinaire avec nos produits Jadida',
      tag: 'Événement'
    }
  ];

  selectedGamme = signal('Toutes');
  gammes = ['Toutes', 'Gandour', 'Vega', 'Essence Trois Lions'];

  products = [
    // --- DÉLIA ---
    {
      image: 'Gamme-DELIA-819x1024.jpg',
      name: 'Gamme Délia',
      brand: 'Délia',
      category: 'Pâtes à tartiner & Chocolats',
      description: 'Toute la gourmandise Délia dans une gamme complète'
    },
    {
      image: 'delia-chocolate-500g_otiuxq.jpg',
      name: 'Délia Chocolat 500g',
      brand: 'Délia',
      category: 'Confiserie',
      description: 'Chocolat onctueux pour vos moments de plaisir'
    },
    {
      image: 'delia-pate-a-tartiner-1kg.webp',
      name: 'Délia Pâte à tartiner 1kg',
      brand: 'Délia',
      category: 'Pâtes à tartiner',
      description: 'Le grand format idéal pour les familles gourmandes'
    },
    {
      image: 'delia-chocolate-500g_otiuxq.jpg',
      name: 'Délia Chocolat Lait 250g',
      brand: 'Délia',
      category: 'Confiserie',
      description: 'Le format pratique à emporter partout'
    },
    {
      image: 'delia-pate-a-tartiner-1kg.webp',
      name: 'Délia Pâte à tartiner 500g',
      brand: 'Délia',
      category: 'Pâtes à tartiner',
      description: 'L\'incontournable du petit déjeuner'
    },

    // --- JADIDA ---
    {
      image: 'mayonnaise-jadida-600x600.jpg',
      name: 'Mayonnaise Jadida 500ml',
      brand: 'Jadida',
      category: 'Condiments',
      description: "Crémeuse et savoureuse, idéale pour l'assaisonnement"
    },
    {
      image: 'Jadida-1L-2048x2048.jpg',
      name: 'Huile Jadida 1L',
      brand: 'Jadida',
      category: 'Huiles',
      description: 'Huile végétale purifiée et raffinée'
    },
    {
      image: 'Margarine-Jadida-1-800x800.jpg',
      name: 'Margarine Jadida',
      brand: 'Jadida',
      category: 'Beurres & Margarines',
      description: 'Excellente pour la cuisine et la pâtisserie'
    },
    {
      image: 'Jadida-1L-2048x2048.jpg',
      name: 'Huile Jadida 5L',
      brand: 'Jadida',
      category: 'Huiles',
      description: 'Grand format économique pour professionnels'
    },
    {
      image: 'mayonnaise-jadida-600x600.jpg',
      name: 'Mayonnaise Jadida 250ml',
      brand: 'Jadida',
      category: 'Condiments',
      description: "Le format de table incontournable"
    },

    // --- VEGA ---
    {
      image: 'vega_foods_product_01.jpg',
      name: 'Gamme Vega Foods',
      brand: 'Vega',
      category: 'Général',
      description: 'Qualité alimentaire supérieure par Vega Foods'
    },
    {
      image: 'G_Cveg2-scaled.jpg',
      name: 'Lait Concentré Vega',
      brand: 'Vega',
      category: 'Laiterie',
      description: 'Lait concentré onctueux et délicieux'
    },
    {
      image: 'OIP (1).webp',
      name: 'Vega Céréales',
      brand: 'Vega',
      category: 'Céréales',
      description: 'Céréales croustillantes pour bien démarrer'
    },
    {
      image: 'OIP (7).webp',
      name: 'Vega Snacks',
      brand: 'Vega',
      category: 'Snacks',
      description: 'Des snacks délicieux pour toutes vos pauses'
    },
    {
      image: 'vega_foods_product_01.jpg',
      name: 'Vega Lait en Poudre',
      brand: 'Vega',
      category: 'Laiterie',
      description: 'Lait en poudre instantané riche en vitamines'
    },

    // --- GANDOUR ---
    {
      image: 'OIP.webp',
      name: 'Produits Gandour',
      brand: 'Gandour',
      category: 'Parfumerie & Divers',
      description: 'La qualité exceptionnelle Gandour au quotidien'
    },
    {
      image: 'OIP.webp',
      name: 'Gandour Lait Fraîcheur',
      brand: 'Gandour',
      category: 'Soins corporels',
      description: 'Lait rafraîchissant pour la peau'
    },
    {
      image: 'OIP (1).webp',
      name: 'Gandour Pommade',
      brand: 'Gandour',
      category: 'Pommade',
      description: 'Protection quotidienne pour tous les types de peau'
    },
    {
      image: 'OIP (7).webp',
      name: 'Gandour Savon',
      brand: 'Gandour',
      category: 'Savon',
      description: 'Savon doux parfumé au quotidien'
    },
    {
      image: 'OIP.webp',
      name: 'Gandour Crème Riche',
      brand: 'Gandour',
      category: 'Crème',
      description: 'Hydratation intense pour le corps et le visage'
    },
    {
      image: 'essence-3-lions-vanille-30ml.webp',
      name: 'Essence 3 Lions Vanille',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Arôme vanille concentré, idéal pour vos pâtisseries'
    },
    {
      image: 'essence-3-lion-fraise-30-ml.webp',
      name: 'Essence 3 Lions Fraise',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Parfum fraise intense pour desserts et boissons'
    },
    {
      image: 'essence-3-lions-banane-30ml.webp',
      name: 'Essence 3 Lions Banane',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Arôme banane pour des créations gourmandes'
    },
    {
      image: 'essence-3-lion-citron-30-ml.webp',
      name: 'Essence 3 Lions Citron',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Essence aromatique pour pâtisseries et boissons'
    },
    {
      image: 'essence-3-lion-coco-30-ml.webp',
      name: 'Essence 3 Lions Coco',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Délicieux parfum de noix de coco pour vos desserts'
    },
    {
      image: 'essence-3-lions-bissap-30-ml.webp',
      name: 'Essence 3 Lions Bissap',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Le goût authentique du bissap concentré'
    },
    {
      image: 'essence-3-lions-caramel-30ml.webp',
      name: 'Essence 3 Lions Caramel',
      brand: 'Essence 3 Lion',
      category: 'Arômes',
      description: 'Douceur caramélisée pour accompagner vos créations'
    },
    {
      image: 'essence-colorant-3-lions-rouge-30ml.webp',
      name: 'Colorant 3 Lions Rouge',
      brand: 'Essence 3 Lion',
      category: 'Colorants',
      description: 'Colorant alimentaire rouge de qualité professionnelle'
    }
  ];

  promotions = signal([
    {
      image: 'jadida1.png',
      name: 'Pack Promo Jadida',
      discount: '-15%',
      endsIn: '3 jours',
      description: 'Un assortiment complet de produits Jadida pour votre cuisine.'
    },
    {
      image: 'delia-pate-a-tartiner-1kg.webp',
      name: 'Délia 1kg x 2',
      discount: '-13%',
      endsIn: '5 jours',
      description: 'Doublez le plaisir avec ce pack familial de pâte à tartiner Délia.'
    },
    {
      image: 'mayonnaise-jadida-600x600.jpg',
      name: 'Mayonnaise Jadida 500ml',
      discount: '-20%',
      endsIn: '24 heures',
      description: 'Profitez d\'une réduction exceptionnelle sur la mayonnaise préférée des gourmets.'
    },
    {
      image: 'Jadida-1L-2048x2048.jpg',
      name: 'Huile Jadida 5L',
      discount: '-7%',
      endsIn: '2 jours',
      description: 'L\'huile de qualité supérieure au meilleur prix du marché.'
    }
  ]);

  showAllProducts = signal(false);

  filteredProducts = computed(() => {
    const gamme = this.selectedGamme();
    let result = this.products;
    if (gamme !== 'Toutes') {
      if (gamme === 'Gandour') {
        result = this.products.filter(p => p.brand === 'Gandour' || p.brand === 'Jadida' || p.brand === 'Délia');
      } else if (gamme === 'Essence Trois Lions') {
        result = this.products.filter(p => p.brand === 'Essence 3 Lion');
      } else {
        result = this.products.filter(p => p.brand === gamme);
      }
    }

    if (!this.showAllProducts()) {
      return result.slice(0, 4);
    }
    return result;
  });

  hasMoreProducts = computed(() => {
    const gamme = this.selectedGamme();
    let result = this.products;
    if (gamme !== 'Toutes') {
      if (gamme === 'Gandour') {
        result = this.products.filter(p => p.brand === 'Gandour' || p.brand === 'Jadida' || p.brand === 'Délia');
      } else if (gamme === 'Essence Trois Lions') {
        result = this.products.filter(p => p.brand === 'Essence 3 Lion');
      } else {
        result = this.products.filter(p => p.brand === gamme);
      }
    }
    return result.length > 4 && !this.showAllProducts();
  });

  selectGamme(gamme: string) {
    this.selectedGamme.set(gamme);
    this.showAllProducts.set(false);
  }

  selectGammeAndNavigate(gamme: string, event: Event) {
    event.preventDefault();
    this.selectGamme(gamme);
    this.navigateTo('produits', event);
    this.isDropdownOpen.set(false);
  }

  stats = [
    { value: '15+', label: 'Années d\'expérience' },
    { value: '200+', label: 'Produits importés' },
    { value: '50+', label: 'Partenaires mondiaux' },
    { value: '1000+', label: 'Clients satisfaits' }
  ];

  ngOnInit() {
    this.startAutoSlide();
    // Simuler le chargement de la page
    setTimeout(() => {
      this.isPageLoaded.set(true);
      // Attendre la transition de fade-out avant de cacher le loader
      setTimeout(() => {
        this.isLoaderVisible.set(false);
      }, 500);
    }, 5000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide.update(v => (v + 1) % this.slides.length);
  }

  prevSlide() {
    this.currentSlide.update(v => (v - 1 + this.slides.length) % this.slides.length);
  }

  goToSlide(index: number) {
    this.currentSlide.set(index);
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  navigateTo(page: string, event: Event) {
    event.preventDefault();
    this.navService.navigateTo(page);
    this.isMenuOpen.set(false);
    this.isDropdownOpen.set(false);
  }

  handleLogin(event: Event) {
    event.preventDefault();
    const email = this.loginEmail().trim();
    const password = this.loginPassword();

    if (!email || !password) {
      this.showNotification('Veuillez remplir tous les champs', 'error');
      return;
    }

    this.authService.login(email, password).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        console.log('Role reçu:', response.user.role);
        this.authService.setAuthData(response);
        this.showNotification('Connexion réussie !', 'success');
        // Redirection selon le rôle
        switch (response.user.role) {
          case 'ADMIN':
            console.log('ADMIN connecté - reste sur la page d\'accueil');
            // L'admin reste sur la page d'accueil et peut accéder à l'interface employé via le menu
            this.navigateTo('accueil', event);
            break;
          default:
            console.log('Rôle non admin, redirection vers accueil:', response.user.role);
            this.navigateTo('accueil', event);
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        console.error('Error status:', err.status);
        console.error('Error message:', err.error?.message || err.message);
        if (err.status === 401) {
          this.showNotification('Email ou mot de passe incorrect', 'error');
        } else if (err.status === 404) {
          this.showNotification('Utilisateur non trouvé', 'error');
        } else if (err.status === 0) {
          this.showNotification('Erreur de connexion au serveur', 'error');
        } else {
          this.showNotification('Erreur: ' + (err.error?.message || err.message), 'error');
        }
      }
    });
  }

  logout(event: Event) {
    event.preventDefault();
    this.authService.logout();
    this.navigateTo('accueil', event);
  }

  newsletterValue = signal('');
  notification = signal<{message: string, type: 'success' | 'error'} | null>(null);

  // Login form
  loginEmail = signal('');
  loginPassword = signal('');

  // Admin registration form
  isAdminRegisterMode = signal(false);
  adminRegisterEmail = signal('');
  adminRegisterPassword = signal('');
  adminRegisterNom = signal('');
  adminRegisterConfirmPassword = signal('');

  subscribeNewsletter() {
    const value = this.newsletterValue().trim();
    if (value) {
      this.showNotification('Merci ! Vous êtes maintenant inscrit à nos alertes promotions.', 'success');
      this.newsletterValue.set('');
    } else {
      this.showNotification('Veuillez entrer un numéro WhatsApp ou un email valide.', 'error');
    }
  }

  toggleAdminRegisterMode() {
    this.isAdminRegisterMode.update(v => !v);
  }

  handleAdminRegister(event: Event) {
    event.preventDefault();
    const email = this.adminRegisterEmail().trim();
    const password = this.adminRegisterPassword();
    const confirmPassword = this.adminRegisterConfirmPassword();
    const nom = this.adminRegisterNom().trim();

    if (!email || !password || !nom) {
      this.showNotification('Veuillez remplir tous les champs', 'error');
      return;
    }

    if (password !== confirmPassword) {
      this.showNotification('Les mots de passe ne correspondent pas', 'error');
      return;
    }

    if (password.length < 6) {
      this.showNotification('Le mot de passe doit contenir au moins 6 caractères', 'error');
      return;
    }

    this.authService.register(email, password, nom).subscribe({
      next: (response) => {
        this.authService.setAuthData(response);
        this.showNotification('Compte admin créé avec succès !', 'success');
        this.isAdminRegisterMode.set(false);
        this.router.navigate(['/employe']);
      },
      error: (err) => {
        console.error('Admin register error:', err);
        console.error('Error status:', err.status);
        console.error('Error message:', err.error?.message || err.message);
        if (err.status === 409) {
          this.showNotification('Cet email est déjà utilisé', 'error');
        } else if (err.status === 0) {
          this.showNotification('Erreur de connexion au serveur', 'error');
        } else {
          this.showNotification('Erreur: ' + (err.error?.message || err.message), 'error');
        }
      }
    });
  }

  showNotification(message: string, type: 'success' | 'error') {
    this.notification.set({ message, type });
    setTimeout(() => {
      this.notification.set(null);
    }, 4000);
  }
}
