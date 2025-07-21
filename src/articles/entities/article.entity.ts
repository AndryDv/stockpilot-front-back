import { Categorie } from 'src/categorie/entities/categorie-entity';
import { Commande } from 'src/commande/entities/commande.entity';
import { Personne } from 'src/personne/entities/personne.entity';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity("articles")
export class Article {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nomArticle: string

    @Column()
    prix: number

    @Column()
    quantite: number

    @Column({default: null})
    description: string

    @Column()
    images: string

    @ManyToOne(() => Categorie, cat => cat.articles,
    {onDelete: "CASCADE", onUpdate:"CASCADE", orphanedRowAction:"delete"})
    categories: Categorie | number

    @ManyToOne(() => Personne, perso => perso.articles,
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    personne: Personne | number

    @OneToMany(() => Commande, commande => commande.article,
    {cascade:true})
    commande: Commande[] | number

    @CreateDateColumn()
    createdAt: Date

    @DeleteDateColumn()
    deletedAt: Date

    @UpdateDateColumn()
    updatedAt: Date


}
