import { DataSource } from "typeorm";
import { Usuario } from "./entities/Usuario";
import { Paciente } from "./entities/Paciente";
import { Profissional } from "./entities/Profissional";
import { Consulta } from "./entities/Consulta";
import { Prontuario } from "./entities/Prontuario";
import { AuditoriaLog } from "./entities/AuditoriaLog";

const url = process.env.DATABASE_URL || "postgres://sgss:sgss_pwd@localhost:5432/sgssdb";
const isTest = process.env.NODE_ENV === 'test';


export const AppDataSource = new DataSource(isTest ? {
  type: 'sqlite',
  database: ':memory:',
  synchronize: true,
  logging: false,
  entities: [Usuario, Paciente, Profissional, Consulta, Prontuario, AuditoriaLog],
} : {
  type: "postgres",
  url,
  synchronize: true, // ONLY for development. Use migrations in production.
  logging: false,
  entities: [Usuario, Paciente, Profissional, Consulta, Prontuario, AuditoriaLog],
});
