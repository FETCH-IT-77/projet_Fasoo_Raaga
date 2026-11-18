import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PromotionService } from '../../../services/promotion.service';

interface Promotion {
  id: number;
  name: string;
  discount: string;
  endsIn: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-employe-promotions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promotions.html',
  styleUrl: './promotions.css'
})
export class PromotionsComponent implements OnInit {
  // Etat initial des promotions
  promotions = signal<any[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);

  constructor(private promotionService: PromotionService) {}

  ngOnInit() {
    this.loadPromotions();
  }

  loadPromotions() {
    this.isLoading.set(true);
    this.error.set(null);
    this.promotionService.getActivePromotions().subscribe({
      next: (data) => {
        this.promotions.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Erreur lors du chargement des promotions');
        this.isLoading.set(false);
        console.error('Error loading promotions:', err);
      }
    });
  }

  // Pagination
  currentPage = signal(1);
  itemsPerPage = 6;

  pagedPromotions = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.promotions().slice(start, end);
  });

  totalPages = computed(() => Math.ceil(this.promotions().length / this.itemsPerPage));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  setPage(page: number) {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Etat Modal CRUD
  showModal = signal(false);
  isEditing = signal(false);
  currentPromo = signal<any>({
    id: 0,
    name: '',
    discount: '',
    description: '',
    imageUrl: 'placeholder-promo.jpg',
    startDate: '',
    endDate: ''
  });

  openAddModal() {
    this.isEditing.set(false);
    this.currentPromo.set({
      id: 0,
      name: '',
      discount: '',
      description: '',
      imageUrl: 'placeholder-promo.jpg',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    this.showModal.set(true);
  }

  openEditModal(promo: Promotion) {
    this.isEditing.set(true);
    this.currentPromo.set({ ...promo });
    this.showModal.set(true);
  }

  savePromotion() {
    const promo = this.currentPromo();
    if (this.isEditing()) {
      this.promotionService.updatePromotion(promo.id, promo).subscribe({
        next: () => {
          this.loadPromotions();
          this.showModal.set(false);
        },
        error: (err) => {
          console.error('Error updating promotion:', err);
          alert('Erreur lors de la modification de la promotion');
        }
      });
    } else {
      this.promotionService.createPromotion(promo).subscribe({
        next: () => {
          this.loadPromotions();
          this.showModal.set(false);
        },
        error: (err) => {
          console.error('Error creating promotion:', err);
          alert('Erreur lors de la création de la promotion');
        }
      });
    }
  }

  deletePromotion(id: number) {
    if (confirm('Etes-vous sur de vouloir supprimer cette promotion ?')) {
      this.promotionService.deletePromotion(id).subscribe({
        next: () => {
          this.loadPromotions();
          if (this.pagedPromotions().length === 0 && this.currentPage() > 1) {
            this.setPage(this.currentPage() - 1);
          }
        },
        error: (err) => {
          console.error('Error deleting promotion:', err);
          alert('Erreur lors de la suppression de la promotion');
        }
      });
    }
  }

  onImageChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.currentPromo.update(p => ({ ...p, imageUrl: file.name }));
    }
  }
}
