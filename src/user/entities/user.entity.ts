import { Personne } from "src/personne/entities/personne.entity";
import { Role } from "src/roles/entities/role.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("user")
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    username: string

    @Column()
    email: string

    @Column()
    password: string

    @Column()
    passwordConfirm: string

    @OneToOne(() => Role, role => role.user,
    {cascade: true})
    roles: Role | number

    @OneToOne(() => Personne, person => person.user,
    {cascade: true})
    person: Personne | number

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date
}
