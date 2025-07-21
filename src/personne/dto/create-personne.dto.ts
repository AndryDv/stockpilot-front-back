import { User } from "src/user/entities/user.entity"

export class CreatePersonneDto {
    nom: string
    prenom: string
    adresse: string
    contact: string
    images: string
    user: User | number
}
