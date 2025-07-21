import { Personne } from "src/personne/entities/personne.entity"

export class CreateBoutiqueDto {
    nom: string
    adresse: string
    personne: Personne | number
}
