import { Personne } from "src/personne/entities/personne.entity"

export class CreateClientDto {
    nom: string
    adresse: string
    contact: string
    personne: Personne | number
}
