import { Article } from "src/articles/entities/article.entity";
import { Commande } from "src/commande/entities/commande.entity";
import { Personne } from "src/personne/entities/personne.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("categorie")
export class Categorie {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nomCat: string

    @Column()
    description: string

    @ManyToOne(() => Personne, perso => perso.categorie,
    {onDelete:"CASCADE", onUpdate:"CASCADE", orphanedRowAction:"delete"})
    vendeur: Personne | number

    @OneToMany(() => Article, art => art.categories,
    {cascade: true})
    articles: Article[] | number

    @OneToMany(() => Commande, commande => commande.categorie,
    {cascade:true})
    commande: Commande[] | number

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date
}