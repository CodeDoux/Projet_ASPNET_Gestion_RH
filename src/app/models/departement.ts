import { User } from "./user"

export class Departement {
    id!: number
    nom!: string
    resId!: number
    responsable?: User| null;
}
