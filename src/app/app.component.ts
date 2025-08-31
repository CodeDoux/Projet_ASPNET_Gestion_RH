import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Projet_ASPNET';
  role: string = '';

  constructor(private auth : AuthService, private router : Router){
    
  }
  ngOnInit(): void {
    this.role=this.auth.getUserRole();
  }

  isAuthenticated(){
    return this.auth.isAuthenticated();
  }
  isAdmin(){
    return this.role === "ADMIN";
  }
  isEmploye(){
    return this.role === "EMPLOYE";
  }
   isManager(){
    return this.role === "MANAGER";
  }
  logOut(){
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
