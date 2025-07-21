import { Personne } from "src/personne/entities/personne.entity";
import { User } from "src/user/entities/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("roles")
export class Role {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    roles: string

    @OneToOne(() => Personne, perso => perso.role, 
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    @JoinColumn()
    personne : Personne | number;

    @OneToOne(() => User, users => users.roles, 
    {onDelete: "CASCADE", onUpdate: "CASCADE", orphanedRowAction: "delete"})
    @JoinColumn()
    user : User | number;

    @CreateDateColumn()
    createdAt: Date

    @DeleteDateColumn()
    deletedAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}
