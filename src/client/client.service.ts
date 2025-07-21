import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Personne } from 'src/personne/entities/personne.entity';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>
  ){}

  async create(clientDto: CreateClientDto) {
    const {personne} = clientDto

    const getPerso = await this.persoRepo.findOneBy({id: +clientDto.personne})
    if(!getPerso) throw new NotFoundException("person id not found")

    const getClient = await this.clientRepo.createQueryBuilder("client")
    .where("client.nom=:nom", {nom: clientDto.nom})
    .andWhere("client.contact=:contact", {contact: clientDto.contact})
    .orWhere("client.nom=:nom", {nom: clientDto.nom})
    .getOne()
    if(getClient) throw new BadRequestException("client/existe");

    const setClient = this.clientRepo.create({
      ...clientDto,
      personne: getPerso
    })

    const saveClient = await this.clientRepo.save(setClient)
    return saveClient
  }

  async findAll() {
    try{
      return await this.clientRepo.find({relations: ["personne"]})
    }
    catch(error){
      throw new NotFoundException("client not found")
    }
  }

  async findOne(id: number) {
    try{
      return await this.clientRepo.findOne({
        where: {id},
        relations: ["personne"]
      })
    }
    catch(error){
      throw new NotFoundException("client not found")
    }
  }

  async update(id: number, updateClientDto: UpdateClientDto) {
    await this.clientRepo.update(id, updateClientDto)
    const getClient = await this.findOne(id)
    return getClient
  }

  async remove(id: number) {
    await this.clientRepo.delete(id)
  }
}
