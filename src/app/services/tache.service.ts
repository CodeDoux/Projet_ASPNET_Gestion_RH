import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Tache } from '../models/tache';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class TacheService {
  private URL="http://localhost:5146/api/Taches"

  constructor(private httpClient: HttpClient,private auth: AuthService) { }

  getAll(){
      return this.httpClient.get<Tache[]>(this.URL,{headers: this.auth.getHeaders()});
  }

  addTache(tache: Tache){
    return this.httpClient.post<Tache>(this.URL,tache,{headers: this.auth.getHeaders()});
  }

  updateTache(tache: Tache, id: number){
      return this.httpClient.put<Tache>(this.URL+"/"+id,tache,{headers: this.auth.getHeaders()});
  }
  
  deleteTache(id: number){
      return this.httpClient.delete(this.URL+"/"+id,{headers: this.auth.getHeaders()});
  }
  
  getById(id: number){
      return this.httpClient.get<Tache>(this.URL+"/"+id,{headers: this.auth.getHeaders()});
  }
  terminerTache(id: number){
      return this.httpClient.put<Tache>(`${this.URL}/terminer`,id,{headers: this.auth.getHeaders()});
  }
  getTachesByEmploye(id: number) {
        return this.httpClient.get<Tache[]>(`${this.URL}/taches/${id}`,{headers: this.auth.getHeaders()});
      }
}
