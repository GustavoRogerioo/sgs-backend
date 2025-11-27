import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("pacientes")
export class Paciente {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  nome!: string;

  @Column()
  cpf!: string;

  @Column({ nullable: true })
  dataNascimento!: string | null;

  @Column({ default: false })
  consentimentoLGPD!: boolean;

  @CreateDateColumn()
  criadoEm!: Date;
}
