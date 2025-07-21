import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBoutiqueDto } from './dto/create-boutique.dto';
import { UpdateBoutiqueDto } from './dto/update-boutique.dto';
import { Repository } from 'typeorm';
import { Boutique } from './entities/boutique.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Personne } from 'src/personne/entities/personne.entity';

@Injectable()
export class BoutiqueService {
  constructor(
    @InjectRepository(Boutique)
    private boutiqueRepo: Repository<Boutique>,
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>
  ){}

  async create(boutiqueDto: CreateBoutiqueDto) {
    const getBoutique = await this.boutiqueRepo.createQueryBuilder("boutique")
    .where("boutique.nom=:nom", {nom: boutiqueDto.nom})
    .andWhere("boutique.personne=:personne", {personne: boutiqueDto.personne})
    .getOne()
    if(getBoutique) throw new BadRequestException("boutique déjà existe");

    const getPerso = await this.persoRepo.findOneBy({id: +boutiqueDto.personne})
    if(!getPerso) throw new NotFoundException("person not found");

    const saveBoutique = this.boutiqueRepo.create({
      ...boutiqueDto,
      personne: getPerso
    })

    return await this.boutiqueRepo.save(saveBoutique);
  }

  async findAll() {
    try{
      return await this.boutiqueRepo.find({relations:["personne"]})
    }
    catch(error){
      throw new NotFoundException("boutique not found")
    }
  }

  async findOne(id: number) {
    try{
      return this.boutiqueRepo.findOne({
        where: {id},
        relations: ["personne"]
      })
    }
    catch(error){
      throw new NotFoundException("boutique not found")
    }
  }

  async update(id: number, updateBoutiqueDto: UpdateBoutiqueDto) {
    await this.boutiqueRepo.update(id, updateBoutiqueDto)
    const getBoutique = await this.findOne(id)
    return getBoutique
  }

  async remove(id: number) {
    await this.boutiqueRepo.delete(id)
  }
}
