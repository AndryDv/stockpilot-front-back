import { Article } from "src/articles/entities/article.entity";
import { Boutique } from "src/boutique/entities/boutique.entity";
import { Categorie } from "src/categorie/entities/categorie-entity";
import { Client } from "src/client/entities/client.entity";
import { Commande } from "src/commande/entities/commande.entity";
import { Role } from "src/roles/entities/role.entity";
import { User } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("personne")
export class Personne {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nom: string

    @Column()
    prenom: string

    @Column({default:null})
    adresse: string

    @Column({default: null})
    contact: string

    @Column({default: null})
    images: string

    @OneToOne(() => User, user => user.person, 
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction:"delete"})
    @JoinColumn()
    user: User | number

    @OneToOne(() => Role, roles => roles.personne,
    {cascade:true})
    role: Role | number

    @OneToMany(() => Commande, commande => commande.vendeur,
    {cascade:true})
    commande: Commande[] | number

    @OneToMany(() => Client, client => client.personne,
    {cascade:true})
    client: Client[] | number

    @OneToMany(() => Article, art => art.personne,
    {cascade:true})
    articles: Article[] | number

    @OneToMany(() => Boutique, bout => bout.personne,
    {cascade:true})
    boutique: Boutique[] | number

    @OneToMany(() => Categorie, cat => cat.vendeur, 
    {cascade:true})
    categorie: Categorie[] | number
    
    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date

}
