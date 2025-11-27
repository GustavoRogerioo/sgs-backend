import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("consultas")
export class Consulta {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  pacienteId!: string;

  @Column()
  profissionalId!: string;

  @Column()
  dataHora!: Date;

  @Column()
  status!: string;

  @Column({ nullable: true })
  motivo!: string;

  @CreateDateColumn()
  criadoEm!: Date;
}
