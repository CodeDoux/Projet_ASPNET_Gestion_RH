import { Component } from '@angular/core';
import { Departement } from '../models/departement';
import { DepartementService } from '../services/departement.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../models/user';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-addDepartement',
  standalone: false,
  templateUrl: './addDepartement.component.html',
  styleUrl: './departement.component.css'
})
export class AddDepartementComponent {

  id!: number;
  submitted=false;
  managers: User[]=[];
  errorMessage: string = '';

  constructor(private httpClient : HttpClient, private router : Router, private deptService: DepartementService,private route: ActivatedRoute, private userService: UserService){

  }

   deptForm: FormGroup=new FormGroup(
    {
      id: new FormControl(''),
      nom: new FormControl('', [Validators.required]),
      resId: new FormControl('', [Validators.required]),
    }
  );

  ngOnInit(): void {
    this.getManagers();
    if(this.route.snapshot.paramMap.get('id')){
      this.id=this.route.snapshot.params['id'];
      this.getById(this.id as number);
    }
    
    console.log(this.managers);
  }

  getManagers(){
      this.userService.getManagers().subscribe(
        (data: User[])=>{
          this.managers=data;
        },
        (error)=>{
        console.log(error)
      }
    )
  }
  get f2(){
    return this.deptForm.controls;
  }

  getById(id: number){
      this.deptService.getById(id).subscribe(
        (data: Departement)=>{
          console.log(data);
          this.deptForm.patchValue({
          nom: data.nom,
          resId: String(data.resId)
      });
      console.log("Valeur resId dans form:", this.deptForm.value.resId);
        },
        (error)=>{
          console.log(error);
        }
      )
    }

    onSubmit(){
    this.submitted=true;
    if(this.deptForm.valid){
      console.log("Valeur envoyée :", this.deptForm.value);
      if(this.id){
        const dept: Departement = {
              id: this.deptForm.value.resId,
              nom: this.deptForm.value.nom,
              resId: this.deptForm.value.resId,
              responsable: null
          };
        this.deptService.updateDept(dept,this.id).subscribe(
          ()=>{
            console.log("success");
            this.router.navigateByUrl('depts');
          },
          (error)=>{
            this.errorMessage=error;
            console.log(error);
          }
        )
      }else{
         const dept: Departement = {
                    id: 0,
                    nom: this.deptForm.value.nom,
                    resId: this.deptForm.value.resId,
                    responsable: null
                };
        this.deptService.addDept(dept).subscribe(
          ()=>{
            console.log("success");
            this.router.navigateByUrl('depts');
          },
          (error)=>{
            this.errorMessage=error;
            console.log(error);
          }
        )
      }  
    } 
  }
}
