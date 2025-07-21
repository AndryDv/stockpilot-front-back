import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Personne } from 'src/personne/entities/personne.entity';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepo: Repository<Role>,
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>,
    @InjectRepository(User)
    private userRepo: Repository<User>
  ){}

  async create(RoleDto: CreateRoleDto) {
    const getRole = await this.roleRepo.createQueryBuilder("roles")
    .where("roles.roles=:role", {role: RoleDto.roles})
    .andWhere("roles.personne=:perso", {perso: RoleDto.personne})
    .andWhere("roles.user=:user", {user: +RoleDto.user})
    .getOne()
    if(getRole) throw new BadRequestException("Role existe déjà");

    const getUser = await this.userRepo.findOneBy({id: +RoleDto.user})
    if(!getUser) throw new NotFoundException("user id not found");
    
    const getPerso = await this.persoRepo.findOneBy({id: +RoleDto.personne})
    if(!getPerso) throw new NotFoundException("Person id not found");
    
    const setRole = this.roleRepo.create({
      ...RoleDto,
      personne: getPerso,
      user: getUser
    })

    const saveRole = await this.roleRepo.save(setRole)
    return saveRole;
  }

  async findAll() {
    try{
      const allRole = await this.roleRepo.find({relations: ["personne"]})
      return allRole
    }
    catch(error){
      throw new NotFoundException("role not found")
    }
  }

  async findOne(id: number) {
    try{
      const oneRole = await this.roleRepo.findOne({
        where: {id},
        relations: {personne: true}
      })

      return oneRole
    }
    catch(error){
      throw new NotFoundException("role not found")
    }
  }

  async update(id: number, updateRoleDto: UpdateRoleDto) {
    await this.roleRepo.update(id, updateRoleDto)
    const getRole = await this.findOne(id)
    return getRole
  }

  async remove(id: number) {
    await this.roleRepo.delete(id)
  }
}
