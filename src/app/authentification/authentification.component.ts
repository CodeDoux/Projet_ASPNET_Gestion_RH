import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../models/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-authentification',
  standalone: false,
  templateUrl: './authentification.component.html',
  styleUrl: './authentification.component.css'
})
export class AuthentificationComponent {
private a = new Auth
errorMessage: string = '';
  form: FormGroup;
  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    
    
 this.form = this.fb.group({
 login: ['', Validators.required],
 password: ['', Validators.required]
 });
 }
 login() {
 if (this.form.valid) {
const payload = {
      Login: this.form.value.login,      // lowercase 'login' du form vers majuscule Login
      Password: this.form.value.password
    };
    console.log(payload);
 this.auth.login(payload).subscribe({
  
 next: (res: { token: string }) => {
  console.log('token reçu:', res.token);
  this.auth.saveToken(res.token);
  const role = this.auth.getUserRole();
  console.log(role);
  if (role === 'EMPLOYER') {
    this.router.navigate(['/dashboard-employe']);
  } else if (role === 'ADMIN') {
      this.router.navigate(['/dashboard-admin']);
    } else {
        this.router.navigate(['/dashboard-manager']);
      }
// this.router.navigate(['/employes']);
 },
 error: (err) => {
 console.error('Erreur login:', err);
 this.errorMessage=err;
  
  if (err.error && err.error.errors) {
    console.error('Détails des erreurs de validation :', err.error.errors);
    alert('Erreur de validation : ' + JSON.stringify(err.error.errors));
  } else {
    alert("Identifiants incorrects");
  }
 }
 });
}}

}



