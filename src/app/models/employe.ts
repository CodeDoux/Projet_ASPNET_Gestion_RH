import { Departement } from "./departement"
import { User } from "./user"

export class Employe {
    id!:number
    nomComplet!:string
    poste!:string
    dateEmbauche!:Date
    salaire!:number
    deptId!:number
    dept?: Departement| null;
    userId?:number;
    user?: User| null;
}
