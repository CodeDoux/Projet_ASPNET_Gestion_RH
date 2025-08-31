import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';
import {jwtDecode} from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private URL="http://localhost:5146/api/Auth"

  constructor(private httpClient : HttpClient) { }

  login(connexion: { Login: string; Password: string }) {
 return this.httpClient.post<{ token: string }>(`${this.URL}/login`, connexion);
 }
logout() {
  localStorage.removeItem('token');
}
 register(data: User) {
 return this.httpClient.post<{ token: string }>(`${this.URL}/register`, data);
 }

 saveToken(token: string){
  localStorage.setItem('token',token);
 }

 getToken(){
  return localStorage.getItem('token');
 }
 getUserRole(): string {
  const token = this.getToken();
  console.log("Token:", token);
  if (!token) return '';
  
  const decoded: any = jwtDecode(token);
  return decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || ''; // en fonction du nom de ta claim dans le token
}
 removeToken(){
  return localStorage.removeItem('token');
 }
 getHeaders() {
        return {
        Authorization: 'Bearer ' + this.getToken()
        };
        }
  isAuthenticated(){
    return !!this.getToken();
  }
  
  getUserInfo(): any{
    const token = this.getToken();
    if (!token) return null;

     const decoded: any = jwtDecode(token);

    return {
      id: decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"],
      login: decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"],
      role: decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"],
      exp: decoded.exp
    };
  }
  
}
