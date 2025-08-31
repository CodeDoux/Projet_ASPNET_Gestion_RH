import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Tache } from '../models/tache';
import { TacheService } from '../services/tache.service';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { Employe } from '../models/employe';

@Component({
  selector: 'app-addTache',
  standalone: false,
  templateUrl: './addTache.component.html',
  styleUrl: './tache.component.css'
})
export class AddTacheComponent{
    
    id!: number;
    submitted=false;
    errorMessage: string = '';
    employes:Employe[]=[];

    constructor(private router : Router,private route: ActivatedRoute,private employeService: EmployeService, private tacheService: TacheService){}
    tacheForm: FormGroup=new FormGroup(
      {
         id: new FormControl(''),
         titre: new FormControl('', [Validators.required]),
         etat: new FormControl('', [Validators.required]),
         description: new FormControl('', [Validators.required]),
         dateLimite: new FormControl('', [Validators.required]),
         employeId: new FormControl('', [Validators.required]),
      }
    )

    ngOnInit(): void {
      if(this.route.snapshot.paramMap.get('id')){
      this.id=this.route.snapshot.params['id'];
      this.getById(this.id as number);
    }
    this.getEmploye();
  }
  get f2(){
    return this.tacheForm.controls;
  }

  getById(id: number){
      this.tacheService.getById(id).subscribe(
        (data: Tache)=>{
          const DateFormater = data.dateLimite?.toString().substring(0, 10);
          this.tacheForm.patchValue({
          ...data,
         dateLimite: DateFormater
      });
        },
        (error)=>{
          console.log(error);
        }
      )
    }

    getEmploye(){
      this.employeService.getAll().subscribe(
          (data: Employe[])=>{
            this.employes=data;
            },
              (error)=>{
              console.log(error)
            }
      )
    }

    onSubmit(){
      this.submitted=true;
      if(this.tacheForm.valid){
        if(this.id){
          console.log(this.tacheForm.value);
          this.tacheService.updateTache(this.tacheForm.value,this.id).subscribe(
            ()=>{
            console.log("success");
            this.router.navigateByUrl('taches');
          },
          (error)=>{
            this.errorMessage = error.error; 
            console.log(error);
          }
          )
        }else{
          const tache: Tache = {
              id: 0,
              titre: this.tacheForm.value.titre,
              description: this.tacheForm.value.description,
              dateLimite: this.tacheForm.value.dateLimite,
              etat: this.tacheForm.value.etat,
              employeId: this.tacheForm.value.employeId,
              emp:null
            };
            console.log(this.tacheForm.value);
            this.tacheService.addTache(tache).subscribe(
          ()=>{
            console.log("success");
            this.router.navigateByUrl('taches');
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
