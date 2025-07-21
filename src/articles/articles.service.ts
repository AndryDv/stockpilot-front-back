import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { Repository } from 'typeorm';
import { Categorie } from 'src/categorie/entities/categorie-entity';
import { Personne } from 'src/personne/entities/personne.entity';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectRepository(Article)
    private articleRepo: Repository<Article>,
    @InjectRepository(Categorie)
    private catRepo: Repository<Categorie>,
    @InjectRepository(Personne)
    private persoRepo: Repository<Personne>
  ){}

  async create(articleDto: CreateArticleDto) {
    const getPerso = await this.persoRepo.findOneBy({id: +articleDto.personne})
    if(!getPerso) throw new NotFoundException("person not found");

    const getCat = await this.catRepo.findOneBy({id: +articleDto.categories})
    if(!getCat) throw new NotFoundException("categorie not found");

    const setArticle = this.articleRepo.create({
      ...articleDto,
      categories: getCat,
      personne: getPerso
    })
    return await this.articleRepo.save(setArticle)
  }

  async findAll() {
    try{
      return await this.articleRepo.find({relations:["categories", "personne"]})
    }
    catch(error){
      throw new NotFoundException("article not found")
    }
  }

  async findOne(id: number) {
    try{
      return await this.articleRepo.findOne({
        where: {id},
        relations: ["categories", "personne"]
      })
    }
    catch(error){
      throw new NotFoundException("article not found")
    }
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {
    await this.articleRepo.update(id, updateArticleDto)
    const getArticle = await this.findOne(id)
    return getArticle;
  }

  async remove(id: number) {
    return await this.articleRepo.delete(id)
  }
}
