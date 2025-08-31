import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Tache } from '../models/tache';
import { TacheService } from '../services/tache.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-tache',
  standalone: false,
  templateUrl: './tache.component.html',
  styleUrl: './tache.component.css'
})
export class TacheComponent implements OnInit{
    
    /*id!: number;
    submitted=false;
    errorMessage: string = '';

    tacheForm: FormGroup=new FormGroup(
      {
         id: new FormControl(''),
         titre: new FormControl('', [Validators.required]),
         etat: new FormControl('', [Validators.required]),
      }
    )*/

    errorMessage: string = ''
    taches: Tache[]=[]
    id!: number;

    constructor(private tacheService: TacheService,private auth : AuthService){}

    ngOnInit(): void {
      this.getAll();
    }

    getAll() {
  const role = this.auth.getUserRole();

  if (role === 'ADMIN' || role === 'MANAGER') {
    this.tacheService.getAll().subscribe(
      (data: Tache[]) => {
        this.taches = data;
        console.log(this.taches);
      },
      (err) => {
        this.errorMessage = err;
        console.log(err);
      }
    );
  } else {
    const userInfo = this.auth.getUserInfo();
    console.log(userInfo);
    if (userInfo && userInfo.id) {
      const id = userInfo.id;
      this.tacheService.getTachesByEmploye(id).subscribe(
        (data: Tache[]) => {
          this.taches = data;
          console.log(this.taches);
          console.log("salut");
        },
        (err) => {
          this.errorMessage = err;
          console.log(err);
        }
      );
    }
  }
}

    deleteTache(id: number){
      this.tacheService.deleteTache(id).subscribe(
        ()=>{
          this.getAll();
        },
        (error)=>{
          this.errorMessage=error;
          console.log(error)
        }
      )
    }

    terminerTache(id: number){
      this.tacheService.terminerTache(id).subscribe(
        ()=>{
          this.getAll();
        },
        (error)=>{
          console.log(error)
        }
      )
    }
}
