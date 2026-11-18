import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GammeService } from '../../../services/gamme.service';

@Component({
  selector: 'app-employe-gammes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gammes.html',
  styleUrls: ['./gammes.css']
})
export class GammesComponent implements OnInit {
  // État pour le CRUD Gammes
  gammes = signal<any[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);

  // Pagination
  currentPage = signal(1);
  itemsPerPage = 6;

  pagedGammes = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return this.gammes().slice(start, start + this.itemsPerPage);
  });

  totalPages = computed(() => Math.ceil(this.gammes().length / this.itemsPerPage));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  // État pour les produits d'une gamme
  selectedGammeForProducts = signal<any>(null);
  productsInGamme = signal<any[]>([]);

  showGammeModal = signal(false);
  showProductModal = signal(false);
  isEditing = signal(false);

  currentGamme = signal<any>({ name: '', description: '', imageUrl: '' });
  currentProduct = signal<any>({ name: '', description: '', imageUrl: '' });

  constructor(private gammeService: GammeService) {}

  ngOnInit() {
    this.loadGammes();
  }

  loadGammes() {
    this.isLoading.set(true);
    this.error.set(null);
    this.gammeService.getAllGammes().subscribe({
      next: (data) => {
        this.gammes.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Erreur lors du chargement des gammes');
        this.isLoading.set(false);
        console.error('Error loading gammes:', err);
      }
    });
  }

  // --- Gestion des Gammes ---
  openAddGammeModal() {
    this.isEditing.set(false);
    this.currentGamme.set({ name: '', description: '', imageUrl: '' });
    this.showGammeModal.set(true);
  }

  openEditGammeModal(gamme: any) {
    this.isEditing.set(true);
    this.currentGamme.set({ ...gamme });
    this.showGammeModal.set(true);
  }

  saveGamme() {
    const g = this.currentGamme();
    if (this.isEditing()) {
      this.gammeService.updateGamme(g.id, g).subscribe({
        next: () => {
          this.loadGammes();
          this.showGammeModal.set(false);
        },
        error: (err) => {
          console.error('Error updating gamme:', err);
          alert('Erreur lors de la modification de la gamme');
        }
      });
    } else {
      this.gammeService.createGamme(g).subscribe({
        next: () => {
          this.loadGammes();
          this.showGammeModal.set(false);
        },
        error: (err) => {
          console.error('Error creating gamme:', err);
          alert('Erreur lors de la création de la gamme');
        }
      });
    }
  }

  deleteGamme(id: number) {
    if (confirm('Supprimer cette gamme supprimera aussi tous ses produits. Continuer ?')) {
      this.gammeService.deleteGamme(id).subscribe({
        next: () => {
          this.loadGammes();
          // Ajuster la page courante si nécessaire
          if (this.currentPage() > this.totalPages() && this.totalPages() > 0) {
            this.currentPage.set(this.totalPages());
          }
        },
        error: (err) => {
          console.error('Error deleting gamme:', err);
          alert('Erreur lors de la suppression de la gamme');
        }
      });
    }
  }

  setPage(page: number) {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Gestion des Produits (dans une gamme) ---
  viewProducts(gamme: any) {
    this.selectedGammeForProducts.set(gamme);
    this.productsInGamme.set([
      { id: 101, name: 'Produit Démo 1', description: 'Description du produit...', image: 'jadida1.png' }
    ]);
  }

  closeProductView() {
    this.selectedGammeForProducts.set(null);
  }

  openAddProductModal() {
    this.isEditing.set(false);
    this.currentProduct.set({ name: '', description: '', image: '' });
    this.showProductModal.set(true);
  }

  openEditProductModal(product: any) {
    this.isEditing.set(true);
    this.currentProduct.set({ ...product });
    this.showProductModal.set(true);
  }

  saveProduct() {
    const p = this.currentProduct();
    if (this.isEditing()) {
      this.productsInGamme.update(list => list.map(item => item.id === p.id ? p : item));
    } else {
      const newP = { ...p, id: Date.now() };
      this.productsInGamme.update(list => [...list, newP]);
    }
    this.showProductModal.set(false);
  }

  deleteProduct(id: number) {
    if (confirm('Supprimer ce produit ?')) {
      this.productsInGamme.update(list => list.filter(p => p.id !== id));
    }
  }

  onImageChange(event: any, type: 'gamme' | 'product') {
    const file = event.target.files[0];
    if (file) {
      if (type === 'gamme') {
        this.currentGamme.update(g => ({ ...g, imageUrl: file.name }));
      } else {
        this.currentProduct.update(p => ({ ...p, imageUrl: file.name }));
      }
    }
  }
}
