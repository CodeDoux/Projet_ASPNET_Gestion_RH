import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { Employe } from '../models/employe';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-employe',
  standalone: false,
  templateUrl: './employe.component.html',
  styleUrl: './employe.component.css'
})
export class EmployeComponent implements OnInit {
  employes: Employe[]=[];

  ngOnInit(): void {
      this.getAll();
  }
  constructor(private httpClient : HttpClient, private auth : AuthService, private router : Router, private employeService: EmployeService){

  }

  getAll(){
    const role = this.auth.getUserRole();
    
  if (role === 'ADMIN') {
    this.employeService.getAll().subscribe(
      (data: Employe[])=>{
        this.employes=data;
        console.log(this.employes);
        
      },
      (error)=>{
        console.log(error)
      }
  )}else{
    console.log(this.auth.getUserInfo().id);
    this.employeService.getEmployesInDept(this.auth.getUserInfo().id).subscribe(
      (data: Employe[])=>{
        this.employes=data;
        console.log(this.employes);
        
      },
      (error)=>{
        console.log(error)
      }
    ) 
  }
}

  deleteEmploye(id:number){
    this.employeService.deleteEmploye(id).subscribe(
      ()=>{
        
        this.getAll();
      },
      (error)=>{
        console.log(error)
      }
    ) 
  }

}
