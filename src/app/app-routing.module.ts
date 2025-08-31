import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmployeComponent } from './employe/employe.component';
import { UserComponent } from './user/user.component';
import { AddEmployeComponent } from './employe/addEmploye.component';
import { AuthentificationComponent } from './authentification/authentification.component';
import { DepartementComponent } from './departement/departement.component';
import { AddUserComponent } from './user/addUser.component';
import { AddDepartementComponent } from './departement/addDepartement.component';
import { TacheComponent } from './tache/tache.component';
import { AddTacheComponent } from './tache/addTache.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { DashboardEmployeComponent } from './dashboard-employe/dashboard-employe.component';
import { DashboardManagerComponent } from './dashboard-manager/dashboard-manager.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';

const routes: Routes = [
  {path: '', redirectTo:'login', pathMatch: 'full'},
  {path: 'login', component: AuthentificationComponent},
  {path: 'employes', component: EmployeComponent, canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN', 'MANAGER'] }},
  {path: 'dashboard-employe', component: DashboardEmployeComponent, canActivate: [authGuard, roleGuard], 
  data:{ roles: ['EMPLOYE'] }},
  {path: 'dashboard-admin', component: DashboardAdminComponent, canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN'] }},
  {path: 'dashboard-manager', component: DashboardManagerComponent, canActivate: [authGuard, roleGuard], 
  data:{ roles: ['MANAGER'] }},
  {path: 'users', component: UserComponent, canActivate: [authGuard, roleGuard], 
  data: { roles: ['ADMIN']}},
  {path: 'updateEmploye/:id', component: AddEmployeComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN', 'MANAGER'] }},
  {path: 'addEmploye', component: AddEmployeComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN', 'MANAGER'] }},
  {path: 'addUser', component: AddUserComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN'] }},
  {path: 'depts', component: DepartementComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN']}},
  {path: 'addDept', component: AddDepartementComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN'] }},
  {path: 'updateDept/:id', component: AddDepartementComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN'] }},
  {path: 'updateUser/:id', component: AddUserComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN'] }},
  {path: 'taches', component: TacheComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN', 'MANAGER','EMPLOYE'] }},
  {path: 'addTache', component: AddTacheComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN', 'MANAGER'] }},
  {path: 'updateTache/:id', component: AddTacheComponent,canActivate: [authGuard, roleGuard], 
  data:{ roles: ['ADMIN', 'MANAGER'] }},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
