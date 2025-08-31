import { Employe } from "./employe"

export class Tache {
    id!: number
    titre!: string
    description!: string
    dateLimite!: Date
    etat!: string
    employeId!: number
    emp?: Employe | null;
}
