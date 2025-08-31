import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { TacheService } from '../services/tache.service';

@Component({
  selector: 'app-dashboard-manager',
  standalone: false,
  templateUrl: './dashboard-manager.component.html',
  styleUrl: './dashboard-manager.component.css'
})
export class DashboardManagerComponent implements OnInit{
  totalEmployes = 0;
  tachesEnCours = 0;
  tachesTerminees = 0;
  totalTaches = 0;
  constructor(private auth : AuthService, private tacheService : TacheService, private employeService : EmployeService,  private router : Router){}
  ngOnInit(): void {
    this.statistiques();
  }

  statistiques() {
    this.employeService.getAll().subscribe(data => {
      this.totalEmployes = data.length;
    });

    // Récupère toutes les tâches
    this.tacheService.getAll().subscribe(data => {
      this.totalTaches = data.length;
      this.tachesEnCours = data.filter(t => t.etat === 'EN COURS').length;
      this.tachesTerminees = data.filter(t => t.etat === 'TERMINE').length;
    });
  }

}
