import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data?.['roles'] as string[]; // Rôles autorisés depuis le routing
  const userRole = authService.getUserRole(); // méthode à créer pour lire le rôle du token
  console.log("role:",userRole);
  if (!allowedRoles.includes(userRole)){
    alert("Vous n'avez pas les droits pour accéder à cette page !");
    return false;
  }
  return true;
};

