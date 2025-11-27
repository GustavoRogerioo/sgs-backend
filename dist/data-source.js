"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const Usuario_1 = require("./entities/Usuario");
const Paciente_1 = require("./entities/Paciente");
const Profissional_1 = require("./entities/Profissional");
const Consulta_1 = require("./entities/Consulta");
const Prontuario_1 = require("./entities/Prontuario");
const AuditoriaLog_1 = require("./entities/AuditoriaLog");
const url = process.env.DATABASE_URL || "postgres://sgss:sgss_pwd@localhost:5432/sgssdb";
const isTest = process.env.NODE_ENV === 'test';
exports.AppDataSource = new typeorm_1.DataSource(isTest ? {
    type: 'sqlite',
    database: ':memory:',
    synchronize: true,
    logging: false,
    entities: [Usuario_1.Usuario, Paciente_1.Paciente, Profissional_1.Profissional, Consulta_1.Consulta, Prontuario_1.Prontuario, AuditoriaLog_1.AuditoriaLog],
} : {
    type: "postgres",
    url,
    synchronize: true, // ONLY for development. Use migrations in production.
    logging: false,
    entities: [Usuario_1.Usuario, Paciente_1.Paciente, Profissional_1.Profissional, Consulta_1.Consulta, Prontuario_1.Prontuario, AuditoriaLog_1.AuditoriaLog],
});
