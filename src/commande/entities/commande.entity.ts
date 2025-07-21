import { Article } from 'src/articles/entities/article.entity';
import { Categorie } from 'src/categorie/entities/categorie-entity';
import { Client } from 'src/client/entities/client.entity';
import { Personne } from 'src/personne/entities/personne.entity';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity("commande")
export class Commande {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    quantite: number

    @ManyToOne(() => Article, art => art.commande,
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    article: Article | number

    @ManyToOne(() => Client, client => client.commande,
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    client: Client | number

    @ManyToOne(() => Categorie, cat => cat.commande,
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    categorie: Categorie | number

    @ManyToOne(() => Personne, perso => perso.commande,
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    vendeur: Personne | number

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date
}
