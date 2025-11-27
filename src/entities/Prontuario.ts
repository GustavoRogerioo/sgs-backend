import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("prontuarios")
export class Prontuario {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  pacienteId!: string;

  @Column()
  profissionalId!: string;

  @Column({ nullable: true })
  descricao!: string;

  @CreateDateColumn()
  criadoEm!: Date;
}
