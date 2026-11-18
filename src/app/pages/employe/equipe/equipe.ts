import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeService } from '../../../services/employe.service';
import { InvitationService, InvitationRequest } from '../../../services/invitation.service';

interface Employee {
  nom: string;
  mail: string;
  poste: string;
}

@Component({
  selector: 'app-employe-equipe',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './equipe.html',
  styleUrl: './equipe.css'
})
export class EquipeComponent implements OnInit {
  // Liste des employés
  employees = signal<any[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);

  constructor(private employeService: EmployeService, private invitationService: InvitationService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.isLoading.set(true);
    this.error.set(null);
    this.employeService.getAllEmployes().subscribe({
      next: (data) => {
        this.employees.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Erreur lors du chargement des employés');
        this.isLoading.set(false);
        console.error('Error loading employees:', err);
      }
    });
  }

  isModalOpen = signal(false);
  isEditing = signal(false);
  editingId: number | null = null;

  // Invitation form
  isInvitationMode = signal(false);
  invitationEmail = signal('');
  invitationRole = signal('EMPLOYE');
  availableRoles = ['EMPLOYE', 'COMPTABLE', 'RESPONSABLE', 'SECRETAIRE'];

  newEmployee: Employee = {
    nom: '',
    mail: '',
    poste: ''
  };

  // Pagination
  currentPage = signal(1);
  itemsPerPage = 6;

  pagedEmployees = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return this.employees().slice(start, start + this.itemsPerPage);
  });

  totalPages = computed(() => Math.ceil(this.employees().length / this.itemsPerPage));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  openModal(emp?: any) {
    if (emp) {
      this.isEditing.set(true);
      this.editingId = emp.id;
      this.newEmployee = { nom: emp.nom, mail: emp.mail, poste: emp.poste };
    } else {
      this.isEditing.set(false);
      this.editingId = null;
      this.resetForm();
    }
    this.isModalOpen.set(true);
  }

  openInvitationModal() {
    this.isInvitationMode.set(true);
    this.invitationEmail.set('');
    this.invitationRole.set('EMPLOYE');
  }

  closeInvitationModal() {
    this.isInvitationMode.set(false);
  }

  sendInvitation(event: Event) {
    event.preventDefault();
    const email = this.invitationEmail().trim();
    const role = this.invitationRole();

    if (!email) {
      alert('Veuillez entrer un email');
      return;
    }

    const request: InvitationRequest = { email, role };
    this.invitationService.sendInvitation(request).subscribe({
      next: (response) => {
        alert(`Invitation envoyée à ${email}. Le lien d'invitation est: ${window.location.origin}/invitation?token=${response.token}`);
        this.closeInvitationModal();
      },
      error: (err) => {
        console.error('Error sending invitation:', err);
        alert('Erreur lors de l\'envoi de l\'invitation');
      }
    });
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.resetForm();
  }

  resetForm() {
    this.newEmployee = {
      nom: '',
      mail: '',
      poste: ''
    };
    this.isEditing.set(false);
    this.editingId = null;
  }

  isFormValid(): boolean {
    return !!(this.newEmployee.nom && this.newEmployee.mail && this.newEmployee.poste);
  }

  saveEmployee(event: Event) {
    event.preventDefault();
    if (!this.isFormValid()) return;

    if (this.isEditing() && this.editingId) {
      this.employeService.updateEmploye(this.editingId, this.newEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error updating employee:', err);
          alert('Erreur lors de la modification de l\'employé');
        }
      });
    } else {
      this.employeService.createEmploye(this.newEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.closeModal();
        },
        error: (err) => {
          console.error('Error creating employee:', err);
          alert('Erreur lors de la création de l\'employé');
        }
      });
    }
  }

  deleteEmployee(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet employé ?')) {
      this.employeService.deleteEmploye(id).subscribe({
        next: () => {
          this.loadEmployees();
          // Ajuster la page courante si nécessaire
          if (this.currentPage() > this.totalPages() && this.totalPages() > 0) {
            this.currentPage.set(this.totalPages());
          }
        },
        error: (err) => {
          console.error('Error deleting employee:', err);
          alert('Erreur lors de la suppression de l\'employé');
        }
      });
    }
  }

  setPage(page: number) {
    this.currentPage.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
