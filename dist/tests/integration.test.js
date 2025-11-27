"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const data_source_1 = require("../data-source");
const test_app_1 = __importDefault(require("../test-app"));
describe('Integration', () => {
    beforeAll(async () => {
        await data_source_1.AppDataSource.initialize();
        // clean db
        await data_source_1.AppDataSource.synchronize(true);
    });
    afterAll(async () => {
        await data_source_1.AppDataSource.destroy();
    });
    it('registers, logs in, creates paciente and schedules consulta', async () => {
        const server = test_app_1.default;
        // register admin
        const r1 = await (0, supertest_1.default)(server).post('/auth/register').send({ email: 'admin@test.com', senha: 'pass123', role: 'admin' });
        expect(r1.status).toBe(201);
        const r2 = await (0, supertest_1.default)(server).post('/auth/login').send({ email: 'admin@test.com', senha: 'pass123' });
        expect(r2.status).toBe(200);
        const token = r2.body.accessToken;
        const p = await (0, supertest_1.default)(server).post('/pacientes').set('Authorization', `Bearer ${token}`).send({ nome: 'Joao', cpf: '12345678901' });
        expect(p.status).toBe(201);
        // create professional directly in DB for test
        const profRepo = data_source_1.AppDataSource.getRepository('Profissional');
        const prof = profRepo.create({ nome: 'Dr X', crm: 'CRM123', especialidade: 'Clinico' });
        await profRepo.save(prof);
        const consulta = await (0, supertest_1.default)(server).post('/consultas').set('Authorization', `Bearer ${token}`).send({
            pacienteId: p.body.id,
            profissionalId: prof.id,
            dataHora: new Date(Date.now() + 3600 * 1000).toISOString(),
            motivo: 'Checkup'
        });
        expect(consulta.status).toBe(201);
    });
});
