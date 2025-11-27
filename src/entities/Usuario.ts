import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

export type Role = "admin" | "profissional";

@Entity("usuarios")
export class Usuario {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  email!: string;

  @Column()
  senhaHash!: string;

  @Column()
  role!: Role;

  @Column({ default: true })
  ativo!: boolean;

  @CreateDateColumn()
  criadoEm!: Date;
}
