import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Consulta } from "../entities/Consulta";
import { Profissional } from "../entities/Profissional";

const repo = () => AppDataSource.getRepository(Consulta);
import { audit } from '../utils/auditor';

export async function scheduleConsulta(req: Request, res: Response) {
  const { pacienteId, profissionalId, dataHora, motivo } = req.body;
  if (!pacienteId || !profissionalId || !dataHora) return res.status(400).json({ message: "missing fields" });
  // Very simple conflict check
  const when = new Date(dataHora);
  const conflict = await repo().findOneBy({ profissionalId, dataHora: when as any });
  if (conflict) return res.status(409).json({ message: "professional not available at this time" });
  const c = repo().create({ pacienteId, profissionalId, dataHora: when, motivo });
  await repo().save(c);
  try { await audit((req as any).user?.sub || 'system', 'create', 'consulta', c.id, `Agendou consulta ${c.id}`); } catch (e) {}
  return res.status(201).json(c);
}

export async function listConsultas(req: Request, res: Response) {
  const list = await repo().find({ take: 100 });
  return res.json(list);
}
