import { Personne } from "src/personne/entities/personne.entity"
import { User } from "src/user/entities/user.entity"

export class CreateRoleDto {
    roles: string
    user: User | number
    personne: Personne | number
}
