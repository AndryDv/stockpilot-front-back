import { BadGatewayException, BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from "bcrypt"
import { PersonneService } from 'src/personne/personne.service';
import { CreatePersonneDto } from 'src/personne/dto/create-personne.dto';
import { JwtService } from '@nestjs/jwt';
import { RolesService } from 'src/roles/roles.service';
import { CreateRoleDto } from 'src/roles/dto/create-role.dto';
import { Personne } from 'src/personne/entities/personne.entity';
import { Role } from 'src/roles/entities/role.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private persoService: PersonneService,
    private jwtService: JwtService,
    private roleService: RolesService,
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>,
    @InjectRepository(Role)
    private roleRepo: Repository<Role>
  ){}

  async register(userDto: CreateUserDto) {
    const {nom, prenom, newPassword, ...restData} = userDto
    const verifyEmail = await this.userRepo.findOneBy({email: restData.email.trim()})
    if(verifyEmail) throw new BadRequestException("email/existe");

    const user = this.userRepo.create({
      ...restData
    })
    
    user.passwordConfirm = await bcrypt.genSalt()
    user.password = await bcrypt.hash(user.password, user.passwordConfirm)

    const saveUser = await this.userRepo.save(user)

    const perso = {
      nom: userDto.nom,
      prenom: userDto.prenom,
      user: saveUser.id
    } as CreatePersonneDto

    const getPerson = await this.persoService.create(perso)
    const {password, passwordConfirm, ...resData} = saveUser
    
    const getRole = await this.roleService.create({roles: "user", personne: getPerson.id, user: saveUser.id} as CreateRoleDto)

    const token = this.jwtService.sign({...resData, role: getRole.roles, person: getPerson})
    return {
      "token" : token
    };
  }

  async login(credentials:  CreateUserDto) {
    const {email, password: mdp} = credentials 

    delete credentials.newPassword

    const getUser = await this.userRepo.findOneBy({email: email})
    if(!getUser) throw new BadRequestException("email/incorrect");

    const getPassword = await bcrypt.compare(mdp, getUser.password)
    if(!getPassword) throw new BadRequestException("password/incorrect");
      
    const {password, passwordConfirm, ...restData} = getUser
    
    const getPerso = await this.persoRepo.createQueryBuilder("personne")
    .where("personne.user = :user", {user: +getUser.id}).getOne()

    const getRole = await this.roleRepo.findOneBy({user: getUser.id})

    const token = this.jwtService.sign({...restData, person: getPerso, role: getRole})

    return {"token" : token}
  }

  findAll() {
    return `This action returns all user`;
  }

  async findOne(id: number) {
    return await this.userRepo.findOne({
      where: {id},
      relations: ["person", "roles"]
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const getUser = await this.userRepo.findOneBy({id: +id})
    if(!getUser) throw new BadRequestException("email/incorrect");

    const getPassword = await bcrypt.compare(updateUserDto.password, getUser.password)
    if(!getPassword) throw new BadRequestException("password/incorrect");

    const user = {
      ...updateUserDto
    }

    if(user.email){
      const emailExist = await this.userRepo.findOneBy({email: user.email}) 

      if(emailExist && emailExist.id == id){
        user.email = emailExist.email
      }

      if(emailExist && emailExist.id != id){
        throw new BadRequestException("email/existe");
      }
    }

    user.passwordConfirm = await bcrypt.genSalt()
    user.newPassword = await bcrypt.hash(user.password, user.passwordConfirm) || getUser.password

    const {newPassword, nom, prenom, ...restData} = user

    const setData = {
      ...restData,
      email: user.email,
      password: user.newPassword
    }

    await this.userRepo.update(id, setData);
    return await this.findOne(id)
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
