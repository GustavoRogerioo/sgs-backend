import request from 'supertest';
import { AppDataSource } from '../data-source';
import appModule from '../test-app';

describe('Integration', () => {
  beforeAll(async () => {
    await AppDataSource.initialize();
    // clean db
    await AppDataSource.synchronize(true);
  });

  afterAll(async () => {
    await AppDataSource.destroy();
  });

  it('registers, logs in, creates paciente and schedules consulta', async () => {
    const server = appModule;
    // register admin
    const r1 = await request(server).post('/auth/register').send({ email: 'admin@test.com', senha: 'pass123', role: 'admin' });
    expect(r1.status).toBe(201);

    const r2 = await request(server).post('/auth/login').send({ email: 'admin@test.com', senha: 'pass123' });
    expect(r2.status).toBe(200);
    const token = r2.body.accessToken;

    const p = await request(server).post('/pacientes').set('Authorization', `Bearer ${token}`).send({ nome: 'Joao', cpf: '12345678901' });
    expect(p.status).toBe(201);

    // create professional directly in DB for test
    const profRepo = AppDataSource.getRepository('Profissional');
    const prof = profRepo.create({ nome: 'Dr X', crm: 'CRM123', especialidade: 'Clinico' });
    await profRepo.save(prof);

    const consulta = await request(server).post('/consultas').set('Authorization', `Bearer ${token}`).send({
      pacienteId: p.body.id,
      profissionalId: prof.id,
      dataHora: new Date(Date.now() + 3600*1000).toISOString(),
      motivo: 'Checkup'
    });
    expect(consulta.status).toBe(201);
  });
});
