import { Commande } from 'src/commande/entities/commande.entity';
import { Personne } from 'src/personne/entities/personne.entity';
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity("client")
export class Client {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nom: string

    @Column()
    adresse: string

    @Column()
    contact: string

    @ManyToOne(() => Personne, perso => perso.client,
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})  //1 - 3
    personne: Personne | number

    @OneToMany(() => Commande, com => com.client,
    {cascade:true})
    commande: Commande[] | number

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date



}
