import { Routes } from '@angular/router';
import { EmployeComponent } from './pages/employe/employe';
import { DashboardComponent } from './pages/employe/dashboard/dashboard';
import { GammesComponent } from './pages/employe/gammes/gammes';
import { PromotionsComponent } from './pages/employe/promotions/promotions';
import { EquipeComponent } from './pages/employe/equipe/equipe';
import { ImplantationsComponent } from './pages/employe/implantations/implantations';
import { InvitationComponent } from './pages/invitation/invitation';

export const routes: Routes = [
  { path: 'invitation', component: InvitationComponent },
  { 
    path: 'employe', 
    component: EmployeComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'gammes', component: GammesComponent },
      { path: 'promotions', component: PromotionsComponent },
      { path: 'equipe', component: EquipeComponent },
      { path: 'implantations', component: ImplantationsComponent }
    ]
  }
];
