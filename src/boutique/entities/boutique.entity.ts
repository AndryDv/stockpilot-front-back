import { Personne } from "src/personne/entities/personne.entity"
import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"

@Entity("boutique")
export class Boutique {
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    nom: string

    @Column()
    adresse: string

    @ManyToOne(() => Personne, perso => perso.boutique, 
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    personne: Personne | number

    @CreateDateColumn()
    createdAt: Date

    @DeleteDateColumn()
    deletedAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}
