import { Component } from '@angular/core';
import { Departement } from '../models/departement';
import { DepartementService } from '../services/departement.service';
import { User } from '../models/user';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-departement',
  standalone: false,
  templateUrl: './departement.component.html',
  styleUrl: './departement.component.css'
})
export class DepartementComponent {

  depts: Departement[]=[];
  
  constructor(private deptService: DepartementService){}
  
    ngOnInit(): void {
        this.getAll();
        
    }

    

    getAll(){
      this.deptService.getAll().subscribe(
        (data: Departement[])=>{
          this.depts=data;
        },
        (error)=>{
        console.log(error)
      }
    )
  }

  deleteDept(id:number){
    this.deptService.getById(id).subscribe(
      ()=>{
        this.getAll();
      },
      (error)=>{
        console.log(error)
      }
    )
  }
}
