import { IsEmail, IsString } from "class-validator"

export class CreateUserDto {
    nom: string
    prenom: string
    username: string
    email: string
    password: string
    newPassword: string
    passwordConfirm: string
}

//npm i --save class-validator class-transformer 
//npm i --save @nestjs/config