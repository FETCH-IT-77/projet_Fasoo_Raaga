import { Component, OnInit, OnDestroy, signal, computed, HostListener, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {

  currentSlide = signal(0);
  isMenuOpen = signal(false);
  isDropdownOpen = signal(false);
  
  // Rôles: 'admin', 'employé', 'client'
  userRole = signal<'admin' | 'employé' | 'client'>('admin'); 
  isLoggedIn = signal(false);
  
  canConnect = computed(() => (this.userRole() === 'admin' || this.userRole() === 'employé') && !this.isLoggedIn());

  private intervalId: any;

  constructor(private eRef: ElementRef) {}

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
      image: 'jadida1.png',
      title: 'Jadida — Qualité Premium',
      subtitle: 'Des produits alimentaires de qualité supérieure pour votre cuisine',
      tag: 'Produit Phare'
    },
    {
      image: 'G_Cveg2-scaled.jpg',
      title: 'Légumes & Épices de Qualité',
      subtitle: 'Des produits frais sélectionnés aux quatre coins du monde',
      tag: 'Frais & Naturel'
    },
    {
      image: 'jadida-mayo.png',
      title: 'Mayonnaise Jadida',
      subtitle: 'Crémeuse et savoureuse, parfaite pour toutes vos préparations',
      tag: 'Best-Seller'
    },
    {
      image: 'delia-pate-a-tartiner-1kg.webp',
      title: 'Pâte à Tartiner Délia',
      subtitle: 'Le goût irrésistible qui régale petits et grands',
      tag: 'Nouveau'
    },
    {
      image: 'sooo.png',
      title: 'Soo — Saveurs du Sud',
      subtitle: 'Des produits authentiques pour vos créations culinaires',
      tag: 'Nouveau'
    },
    {
      image: 'P_corn-1.png',
      title: 'Céréales & Snacks Premium',
      subtitle: 'Une gamme variée de produits pour tous les moments de la journée',
      tag: 'Gamme Complète'
    },
    {
      image: 'visuel-pour-site.jpg',
      title: 'Faso Raaga — Import Alimentaire',
      subtitle: 'Votre partenaire de confiance pour des produits importés de qualité',
      tag: 'Nouveau'
    }
  ];

  selectedBrand = signal('Toutes');
  brands = ['Toutes', 'Jadida', 'Vega', 'Gandour', 'Essence 3 Lion', 'Délia'];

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
    const brand = this.selectedBrand();
    let result = this.products;
    if (brand !== 'Toutes') {
      result = this.products.filter(p => p.brand === brand);
    }

    if (!this.showAllProducts()) {
      return result.slice(0, 4);
    }
    return result;
  });

  hasMoreProducts = computed(() => {
    const brand = this.selectedBrand();
    let result = this.products;
    if (brand !== 'Toutes') {
      result = this.products.filter(p => p.brand === brand);
    }
    return result.length > 4 && !this.showAllProducts();
  });

  selectBrand(brand: string) {
    this.selectedBrand.set(brand);
    this.showAllProducts.set(false);
  }

  selectBrandAndNavigate(brand: string, event: Event) {
    event.preventDefault();
    this.selectBrand(brand);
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

  currentPage = signal('accueil');

  navigateTo(page: string, event: Event) {
    event.preventDefault(); // Prevent jumpy anchor tag behavior
    this.currentPage.set(page);
    this.isMenuOpen.set(false);
    this.isDropdownOpen.set(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  handleLogin(event: Event) {
    event.preventDefault();
    // Simulation de connexion
    this.isLoggedIn.set(true);
    this.navigateTo('accueil', event);
  }

  logout(event: Event) {
    event.preventDefault();
    this.isLoggedIn.set(false);
    this.navigateTo('accueil', event);
  }

  newsletterValue = signal('');
  notification = signal<{message: string, type: 'success' | 'error'} | null>(null);
  
  subscribeNewsletter() {
    const value = this.newsletterValue().trim();
    if (value) {
      this.showNotification('Merci ! Vous êtes maintenant inscrit à nos alertes promotions.', 'success');
      this.newsletterValue.set('');
    } else {
      this.showNotification('Veuillez entrer un numéro WhatsApp ou un email valide.', 'error');
    }
  }

  showNotification(message: string, type: 'success' | 'error') {
    this.notification.set({ message, type });
    setTimeout(() => {
      this.notification.set(null);
    }, 4000);
  }
}
