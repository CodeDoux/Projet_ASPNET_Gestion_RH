import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Employe } from '../models/employe';

@Injectable({
  providedIn: 'root'
})
export class EmployeService {

  private URL="http://localhost:5146/api/Employes"
  constructor(private httpClient: HttpClient, private auth : AuthService) { }
  getAll(){
    return this.httpClient.get<Employe[]>(this.URL,{headers: this.auth.getHeaders() });
  }

  addEmploye(employe: Employe){
    return this.httpClient.post<Employe>(this.URL,employe,{headers: this.auth.getHeaders() });
  }

  updateEmploye(employe: Employe, id: number){
    return this.httpClient.put<Employe>(this.URL+"/"+id,employe,{headers: this.auth.getHeaders() });
  }

  deleteEmploye(id: number){
    return this.httpClient.delete(this.URL+"/"+id,{headers: this.auth.getHeaders() });
  }

  getById(id: number){
    return this.httpClient.get<Employe>(this.URL+"/"+id,{headers: this.auth.getHeaders() });
  }

  getEmployesInDept(idDept: number) {
        return this.httpClient.get<Employe[]>(`${this.URL}/employes/${idDept}`,{headers: this.auth.getHeaders()});
      }
}
