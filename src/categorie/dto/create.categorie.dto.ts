import { isEmail, isNotEmpty, isNumber, isString } from "class-validator"
import { Personne } from "src/personne/entities/personne.entity"

export class CatDto{
    //validation: @isString(), isNotEmpty(), isEmail()...
    nomCat: string
    description: string
    vendeur: Personne | number
}



