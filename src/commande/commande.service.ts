import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCommandeDto } from './dto/create-commande.dto';
import { UpdateCommandeDto } from './dto/update-commande.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Commande } from './entities/commande.entity';
import { Repository } from 'typeorm';
import { Article } from 'src/articles/entities/article.entity';
import { Client } from 'src/client/entities/client.entity';
import { Categorie } from 'src/categorie/entities/categorie-entity';
import { Personne } from 'src/personne/entities/personne.entity';

@Injectable()
export class CommandeService {
  constructor(
    @InjectRepository(Commande)
    private commandeRepo: Repository<Commande>,
    @InjectRepository(Article)
    private articleRepo: Repository<Article>,
    @InjectRepository(Client)
    private clientRepo: Repository<Client>,
    @InjectRepository(Categorie)
    private catRepo: Repository<Categorie>,
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>
  ){}

  async create(commandeDto: CreateCommandeDto) {
    const getArticle = await this.articleRepo.findOneBy({id: +commandeDto.article})
    if(!getArticle) throw new NotFoundException("article not found");

    const getClient = await this.clientRepo.findOneBy({id: +commandeDto.client})
    if(!getClient) throw new NotFoundException("client not found");

    const getCat = await this.catRepo.findOneBy({id: +commandeDto.categorie})
    if(!getCat) throw new NotFoundException("categorie not found");

    const getPerso = await this.persoRepo.findOneBy({id: +commandeDto.vendeur})
    if(!getPerso) throw new NotFoundException("personne not found");

    const setCommande = this.commandeRepo.create({
      ...commandeDto,
      article: getArticle,
      client: getClient,
      categorie: getCat,
      vendeur: getPerso
    })
    const saveCommade = await this.commandeRepo.save(setCommande)
    return saveCommade
  }

  async findAll() {
    try{
      return await this.commandeRepo.find({
        relations:["article", "client", "categorie", "vendeur"]
      })
    }
    catch(error){
      throw new NotFoundException("commande not found")
    }
  }

  async findOne(id: number) {
    try{
      return await this.commandeRepo.findOne({
        where: {id},
        relations: {
          article: true,
          client: true,
          categorie: true,
          vendeur: true
        }
      })
    }
    catch(error){
      throw new NotFoundException("commande not found")
    }
  }

  async update(id: number, updateCommandeDto: UpdateCommandeDto) {
    await this.commandeRepo.update(id, updateCommandeDto)
    const getCommande = await this.findOne(id)
    return getCommande;
  }

  async remove(id: number) {
    await this.commandeRepo.delete(id)
  }
}
