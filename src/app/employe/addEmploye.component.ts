import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeService } from '../services/employe.service';
import { Employe } from '../models/employe';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DepartementService } from '../services/departement.service';
import { Departement } from '../models/departement';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';
import { TacheService } from '../services/tache.service';
import { Tache } from '../models/tache';

@Component({
  selector: 'app-addEmploye',
  standalone: false,
  templateUrl: './addEmploye.component.html',
  styleUrl: './employe.component.css'
})
export class AddEmployeComponent implements OnInit {
  id!: number;
  submitted=false;
  role: string = '';
  depts: Departement[]=[];
  

   employeForm: FormGroup=new FormGroup(
    {
      id: new FormControl(''),
      nomComplet: new FormControl('', [Validators.required]),
      poste: new FormControl('', [Validators.required]),
      dateEmbauche: new FormControl('', [Validators.required]),
      salaire: new FormControl('', [Validators.required]),
      deptId: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required]),
      tel: new FormControl('', [Validators.required]),
      login: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
    }
  );

  ngOnInit(): void {
    this.role=this.auth.getUserRole();
      if(this.route.snapshot.paramMap.get('id')){
      this.id=this.route.snapshot.params['id'];
      console.log(this.id);
      this.getById(this.id as number);
    }
    this.getDepts();
    
  }
  constructor(private httpClient : HttpClient, private auth : AuthService, private userService : UserService, private deptService: DepartementService, private router : Router, private employeService: EmployeService,private route: ActivatedRoute){

  }
  get f2(){
    return this.employeForm.controls;
  }
  isManager(){
    return this.role === "MANAGER";
  }
  

  getDepts(){
        this.deptService.getAll().subscribe(
          (data: Departement[])=>{
            this.depts=data;
          },
          (error)=>{
          console.log(error)
        }
    )
  }
  getById(id: number){
    this.employeService.getById(id).subscribe(
      (data: Employe)=>{
        const DateFormater = data.dateEmbauche?.toString().substring(0, 10);
        this.employeForm.patchValue({
        ...data,
        dateEmbauche: DateFormater
      });
      },
      (error)=>{
        console.log(error);
      }
    )
  }

  onSubmit() {
  this.submitted = true;
  if (this.employeForm.valid) {
    if (this.id) {
      const emp: Employe = {
        id: this.employeForm.value.id,   
        nomComplet: this.employeForm.value.nomComplet,
        poste: this.employeForm.value.poste,
        dateEmbauche: this.employeForm.value.dateEmbauche,
        salaire: this.employeForm.value.salaire,
        deptId: this.employeForm.value.deptId,
        userId: this.employeForm.value.userId,
        user: null,
        dept: null
      };
      this.employeService.updateEmploye(emp,this.id).subscribe(
        () => {
          console.log("Employé mis à jour avec succès");
          this.router.navigateByUrl('employes');
        },
        (error) => console.log(error)
      );

    } else {
      const user: User = {
        id: 0,
        email: this.employeForm.value.email,
        tel: this.employeForm.value.tel,
        login: this.employeForm.value.login,
        password: this.employeForm.value.password,
        role: "EMPLOYE"
      };
      this.userService.addUser(user).subscribe(
        (userCreer: User) => {
          console.log("Utilisateur créé", userCreer);
          const emp: Employe = {
            id: 0,
            nomComplet: this.employeForm.value.nomComplet,
            poste: this.employeForm.value.poste,
            dateEmbauche: this.employeForm.value.dateEmbauche,
            salaire: this.employeForm.value.salaire,
            deptId: this.employeForm.value.deptId,
            userId: userCreer.id,
            dept: null,
            user: null
          };

          this.employeService.addEmploye(emp).subscribe(
            () => {
              console.log("Employé créé avec succès");
              this.router.navigateByUrl('employes');
            },
            (error) => console.log(error)
          );
        },
        (error) => console.log(error)
      );
    }
  }
}
  

}
