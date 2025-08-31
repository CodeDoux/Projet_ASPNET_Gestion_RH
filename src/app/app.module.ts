import { NgModule } from '@angular/core';
import { BrowserModule, withI18nSupport } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EmployeComponent } from './employe/employe.component';
import { DepartementComponent } from './departement/departement.component';
import { TacheComponent } from './tache/tache.component';
import { UserComponent } from './user/user.component';
import { HttpClientModule, provideHttpClient, withInterceptors } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { AddEmployeComponent } from './employe/addEmploye.component';
import { AuthentificationComponent } from './authentification/authentification.component';
import { AddUserComponent } from './user/addUser.component';
import { AddDepartementComponent } from './departement/addDepartement.component';
import { AddTacheComponent } from './tache/addTache.component';
import { DashboardEmployeComponent } from './dashboard-employe/dashboard-employe.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { DashboardManagerComponent } from './dashboard-manager/dashboard-manager.component';
import { tokenInterceptor } from './interceptor/token.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    EmployeComponent,
    DepartementComponent,
    TacheComponent,
    UserComponent,
    AddEmployeComponent,
    AddUserComponent,
    AuthentificationComponent,
    AddDepartementComponent,
    AddTacheComponent,
    DashboardEmployeComponent,
    DashboardAdminComponent,
    DashboardManagerComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [
    provideHttpClient(
      withInterceptors([tokenInterceptor])
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
