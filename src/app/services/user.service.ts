import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Employe } from '../models/employe';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private URL="http://localhost:5146/api/Users"
  constructor(private httpClient: HttpClient, private auth: AuthService) { }

   getAll(){
      return this.httpClient.get<User[]>(this.URL,{headers: this.auth.getHeaders()});
    }
  
    addUser(user: User){
      return this.httpClient.post<User>(this.URL,user,{headers: this.auth.getHeaders()});
    }
  
    updateUser(user: User, id: number){
      return this.httpClient.put<User>(this.URL+"/"+id,user,{headers: this.auth.getHeaders()});
    }
  
    deleteUser(id: number){
      return this.httpClient.delete(this.URL+"/"+id,{headers: this.auth.getHeaders()});
    }
  
    getById(id: number){
      return this.httpClient.get<User>(this.URL+"/"+id,{headers: this.auth.getHeaders()});
    }
    getByEmail(email: string){
      return this.httpClient.get<User>(this.URL+"/"+email,{headers: this.auth.getHeaders()});
    }

    getManagers() {
      return this.httpClient.get<User[]>(`${this.URL}/managers`,{headers: this.auth.getHeaders()});
    }
}
