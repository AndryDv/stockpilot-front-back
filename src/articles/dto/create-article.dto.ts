import { Categorie } from "src/categorie/entities/categorie-entity"
import { Personne } from "src/personne/entities/personne.entity"

export class CreateArticleDto {
    nomArticle: string
    prix: number
    quantite: number
    description: string
    images: string
    categories: Categorie | number
    personne: Personne | number
}
