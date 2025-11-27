import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("profissionais")
export class Profissional {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  nome!: string;

  @Column()
  crm!: string;

  @Column()
  especialidade!: string;

  @CreateDateColumn()
  criadoEm!: Date;
}
