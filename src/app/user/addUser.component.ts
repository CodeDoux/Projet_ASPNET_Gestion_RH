import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../models/auth';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { HttpClient } from '@angular/common/http';
import { EmployeService } from '../services/employe.service';
import { Employe } from '../models/employe';

@Component({
  selector: 'app-addUser',
  standalone: false,
  templateUrl: './addUser.component.html',
  styleUrl: './user.component.css'
})
export class AddUserComponent implements OnInit {
  id!: number;
  idEmploye!: number;
  submitted=false;
  errorMessage: string = '';

   userForm: FormGroup=new FormGroup(
    {
      id: new FormControl(''),
      email: new FormControl('', [Validators.required]),
      tel: new FormControl('', [Validators.required]),
      login: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
      role: new FormControl('', [Validators.required]),
    }
  );

  ngOnInit(): void {
    if(this.route.snapshot.paramMap.get('idEmploye')){
      this.idEmploye=this.route.snapshot.params['idEmploye'];
      
    }
      if(this.route.snapshot.paramMap.get('id')){
      this.id=this.route.snapshot.params['id'];
      this.getById(this.id as number);
    }
  }
  constructor(private httpClient : HttpClient,private employeService : EmployeService, private router : Router, private userService: UserService,private route: ActivatedRoute){

  }
  get f2(){
    return this.userForm.controls;
  }
  getById(id: number){
    this.userService.getById(id).subscribe(
      (data: User)=>{
        //console.log(data);
        this.userForm.patchValue(data);
      },
      (error)=>{
        console.log(error);
      }
    )
  }

  onSubmit(){
    this.submitted=true;
    if(this.userForm.valid){
      if(this.id){
        this.userService.updateUser(this.userForm.value,this.id).subscribe(
          ()=>{
            console.log("success");
            this.router.navigateByUrl('users');
          },
          (error)=>{
            this.errorMessage = error.error; 
            console.log(error);
          }
        )
      }else{
        const user: User = {
                    id: 0,
                    email: this.userForm.value.email,
                    tel: this.userForm.value.tel,
                    login: this.userForm.value.login,
                    password: this.userForm.value.password,
                    role: this.userForm.value.role
                };
        this.userService.addUser(user).subscribe(
          ()=>{
            console.log("success");
            this.router.navigateByUrl('users');
          },
          (error)=>{
            console.log(error);
          }
        )
      } 
    }
  } 
}
