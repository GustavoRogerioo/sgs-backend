import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity("auditoria_logs")
export class AuditoriaLog {

  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  usuarioId!: string;

  @Column()
  acao!: string;

  @Column()
  entidade!: string;

  @Column()
  entidadeId!: string;

  @Column({ nullable: true })
  descricao!: string;

  @CreateDateColumn()
  criadoEm!: Date;
}
