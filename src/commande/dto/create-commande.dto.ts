import { Article } from "src/articles/entities/article.entity"
import { Categorie } from "src/categorie/entities/categorie-entity"
import { Client } from "src/client/entities/client.entity"
import { Personne } from "src/personne/entities/personne.entity"

export class CreateCommandeDto {
    quantite: number
    article: Article | number
    client: Client | number
    categorie: Categorie | number
    vendeur: Personne | number
}
