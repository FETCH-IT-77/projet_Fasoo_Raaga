import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Implantation {
  id: number;
  nom: string;
  ville: string;
  adresse: string;
  latitude: number;
  longitude: number;
  telephone: string;
  type: 'siege' | 'annexe';
  actif: boolean;
}

@Component({
  selector: 'app-implantations',
  imports: [CommonModule, FormsModule],
  templateUrl: './implantations.html',
  styleUrl: './implantations.css'
})
export class ImplantationsComponent {
  implantations = signal<Implantation[]>([
    {
      id: 1,
      nom: 'Siège social',
      ville: 'Ouagadougou',
      adresse: 'Centre-ville',
      latitude: 12.3582,
      longitude: -1.6833,
      telephone: '+226 XX XX XX XX',
      type: 'siege',
      actif: true
    },
    {
      id: 2,
      nom: 'Agence Bobo-Dioulasso',
      ville: 'Bobo-Dioulasso',
      adresse: 'Quartier à préciser',
      latitude: 11.1784,
      longitude: -4.2979,
      telephone: '+226 XX XX XX XX',
      type: 'annexe',
      actif: true
    },
    {
      id: 3,
      nom: 'Agence Cissin',
      ville: 'Ouagadougou',
      adresse: 'Cissin',
      latitude: 12.3582,
      longitude: -1.6833,
      telephone: '+226 XX XX XX XX',
      type: 'annexe',
      actif: true
    },
    {
      id: 4,
      nom: 'Agence Dassahgo',
      ville: 'Ouagadougou',
      adresse: 'Dassahgo',
      latitude: 12.3582,
      longitude: -1.6833,
      telephone: '+226 XX XX XX XX',
      type: 'annexe',
      actif: true
    }
  ]);

  showForm = signal(false);
  editingId = signal<number | null>(null);

  formData = {
    nom: '',
    ville: '',
    adresse: '',
    latitude: 0,
    longitude: 0,
    telephone: '',
    type: 'annexe' as 'siege' | 'annexe'
  };

  toggleForm() {
    this.showForm.update(v => !v);
    if (!this.showForm()) {
      this.resetForm();
    }
  }

  resetForm() {
    this.formData = {
      nom: '',
      ville: '',
      adresse: '',
      latitude: 0,
      longitude: 0,
      telephone: '',
      type: 'annexe'
    };
    this.editingId.set(null);
  }

  saveImplantation() {
    if (this.editingId()) {
      // Update existing
      this.implantations.update(list => 
        list.map(item => 
          item.id === this.editingId() ? { ...item, ...this.formData } : item
        )
      );
    } else {
      // Add new
      const newImplantation: Implantation = {
        id: Date.now(),
        ...this.formData,
        actif: true
      };
      this.implantations.update(list => [...list, newImplantation]);
    }
    this.toggleForm();
  }

  editImplantation(implantation: Implantation) {
    this.formData = { ...implantation };
    this.editingId.set(implantation.id);
    this.showForm.set(true);
  }

  deleteImplantation(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette implantation ?')) {
      this.implantations.update(list => list.filter(item => item.id !== id));
    }
  }

  toggleActive(id: number) {
    this.implantations.update(list =>
      list.map(item =>
        item.id === id ? { ...item, actif: !item.actif } : item
      )
    );
  }
}
