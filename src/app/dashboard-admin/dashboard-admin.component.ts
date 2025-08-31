import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { UserService } from '../services/user.service';
import { DepartementService } from '../services/departement.service';
import { TacheService } from '../services/tache.service';

@Component({
  selector: 'app-dashboard-admin',
  standalone: false,
  templateUrl: './dashboard-admin.component.html',
  styleUrl: './dashboard-admin.component.css'
})
export class DashboardAdminComponent implements OnInit{
  totalEmployes = 0;
  totalUsers = 0;
  totalDepts = 0;
  totalTaches = 0;

  constructor(private auth : AuthService,private tacheService : TacheService, private employeService : EmployeService, private userService : UserService, private deptService : DepartementService, private router : Router){}
  ngOnInit(): void {
    this.statistiques();
  }

  statistiques() {
    this.employeService.getAll().subscribe(data => this.totalEmployes = data.length);
    this.userService.getAll().subscribe(data => this.totalUsers = data.length);
    this.deptService.getAll().subscribe(data => this.totalDepts = data.length);
    this.tacheService.getAll().subscribe(data => this.totalTaches = data.length);
  }
}
