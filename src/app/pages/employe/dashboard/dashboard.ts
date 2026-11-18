import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employe-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  // Ces données devraient idéalement venir d'un service partagé
  stats = signal([
    { label: 'Gammes Actives', value: '3', icon: 'package' },
    { label: 'Total Produits', value: '142', icon: 'package' },
    { label: 'Employés', value: '8', icon: 'truck' },
    { label: 'Mise à jour', value: 'Aujourd\'hui', icon: 'layout-dashboard' }
  ]);

  recentActions = [
    { text: 'Gamme Gandour mise à jour', time: 'il y a 5 min', type: 'stock' },
    { text: 'Nouveau visuel produit : Jadida', time: 'il y a 25 min', type: 'stock' },
    { text: 'Modification description Vega', time: 'il y a 2h', type: 'stock' }
  ];
}
