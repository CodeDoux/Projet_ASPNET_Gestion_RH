import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { Auth } from '../models/auth';
import { User } from '../models/user';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  users: User[]=[];
  
    ngOnInit(): void {
        this.getAll();
    }
  
  constructor(private fb: FormBuilder, private userService: UserService, private router: Router) {}

  getAll(){
    this.userService.getAll().subscribe(
      (data : User[])=>{
        this.users=data;
        console.log(this.users);
      },
      (error)=>{
        console.log(error)
      }
    )
  }

  deleteUser(id:number){
    this.userService.deleteUser(id).subscribe(
      ()=>{
        
        this.getAll();
      },
      (error)=>{
        console.log(error)
      }
    ) 
  }
}
