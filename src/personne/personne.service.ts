import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePersonneDto } from './dto/create-personne.dto';
import { UpdatePersonneDto } from './dto/update-personne.dto';
import { Repository } from 'typeorm';
import { Personne } from './entities/personne.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class PersonneService {
  constructor(
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>,
    @InjectRepository(User)
    private userRepo: Repository<User>
  ){} 

  async create(persoDto: CreatePersonneDto) {
    const getUser = await this.userRepo.findOneBy({id: +persoDto.user})
    if(!getUser) throw new NotFoundException("user id not found")

    const getPerson = await this.persoRepo.createQueryBuilder("personne")
    .where("personne.nom = :nom", {nom: persoDto.nom})
    .andWhere("personne.prenom=:prenom", {prenom: persoDto.prenom})
    .andWhere("personne.user=:user", {user: +persoDto.user})
    .getOne()
    if(getPerson) throw new BadRequestException("person déjà exist");

    const setPerso = this.persoRepo.create({
      ...persoDto,
      user: getUser
    })

    const savePerso = await this.persoRepo.save(setPerso)
    return savePerso;
  }

  async findAll() {
    try{
      const getPerso = await this.persoRepo.find()
      return getPerso
    }
    catch(error){
      throw new NotFoundException("person not found")
    }

  }

  async findOne(id: number) {
    try{
      const getPerso = await this.persoRepo.findOne({
        where: {id},
        relations: ["user", "categorie"]
      })
      return getPerso
    }
    catch(error){
      throw new NotFoundException("person not found")
    }
  }

  async update(id: number, updatePersonneDto: UpdatePersonneDto) {
    const setPerso = this.persoRepo.create({
      ...updatePersonneDto,
    })
    
    await this.persoRepo.update(id, setPerso)
    const getPerso = this.findOne(id);
    return getPerso;
  }

  async remove(id: number) {
    await this.persoRepo.delete(id)
  }
}
