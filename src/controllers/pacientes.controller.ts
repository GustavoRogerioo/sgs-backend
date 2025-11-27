import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Paciente } from "../entities/Paciente";

const repo = () => AppDataSource.getRepository(Paciente);
import { audit } from '../utils/auditor';

export async function createPaciente(req: Request, res: Response) {
  const { nome, cpf, dataNascimento } = req.body;
  if (!nome || !cpf) return res.status(400).json({ message: "nome and cpf required" });
  const exists = await repo().findOneBy({ cpf });
  if (exists) return res.status(409).json({ message: "cpf already registered" });
  const paciente = repo().create({ nome, cpf, dataNascimento });
  await repo().save(paciente);
  // auditoria
  try { await audit((req as any).user?.sub || 'system', 'create', 'paciente', paciente.id, `Criou paciente ${paciente.nome}`); } catch (e) {}
  return res.status(201).json(paciente);
}

export async function listPacientes(req: Request, res: Response) {
  const pacientes = await repo().find({ take: 50 });
  return res.json(pacientes);
}

export async function getPaciente(req: Request, res: Response) {
  const { id } = req.params;
  const p = await repo().findOneBy({ id });
  if (!p) return res.status(404).json({ message: "not found" });
  return res.json(p);
}
