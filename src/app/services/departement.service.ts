import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Departement } from '../models/departement';
import { User } from '../models/user';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class DepartementService {
  private URL="http://localhost:5146/api/Departements"
  constructor(private httpClient: HttpClient, private auth: AuthService) { }

  getAll(){
      return this.httpClient.get<Departement[]>(this.URL,{headers: this.auth.getHeaders() });
    }
    
  
    addDept(dept: Departement){
      return this.httpClient.post<Departement>(this.URL,dept,{headers: this.auth.getHeaders() });
    }
  
    updateDept(dept: Departement, id: number){
      return this.httpClient.put<Departement>(this.URL+"/"+id,dept,{headers: this.auth.getHeaders()});
    }
  
    deleteDept(id: number){
      return this.httpClient.delete(this.URL+"/"+id,{headers: this.auth.getHeaders() });
    }
  
    getById(id: number){
      return this.httpClient.get<Departement>(this.URL+"/"+id,{headers: this.auth.getHeaders() });
    }

    

  
}
