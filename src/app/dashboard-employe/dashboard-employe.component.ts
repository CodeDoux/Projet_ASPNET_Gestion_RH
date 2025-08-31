import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { TacheService } from '../services/tache.service';
import { Tache } from '../models/tache';

@Component({
  selector: 'app-dashboard-employe',
  standalone: false,
  templateUrl: './dashboard-employe.component.html',
  styleUrl: './dashboard-employe.component.css'
})
export class DashboardEmployeComponent implements OnInit {
  totalEnCours: number = 0;
  totalTermine: number = 0;
  errorMessage: string = '';
  constructor(private auth : AuthService, private router : Router,private tacheService : TacheService){}
  ngOnInit(): void {
    const userInfo = this.auth.getUserInfo();
    if (userInfo) {
      this.tacheService.getTachesByEmploye(userInfo.id).subscribe(
        (taches: Tache[]) => {
            this.totalEnCours = taches.filter(t => t.etat === 'EN COURS').length;
            this.totalTermine = taches.filter(t => t.etat === 'TERMINE').length;
          },
          (err) => {
            this.errorMessage = "Erreur lors du chargement des tâches";
            console.error(err);
          }
      );
  }  
}
  logOut(){
      this.auth.logout();
      this.router.navigate(['/login']);
    }
}
