import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source";
import { Usuario } from "../entities/Usuario";

const repo = () => AppDataSource.getRepository(Usuario);

export async function register(req: Request, res: Response) {
  const { email, senha, role } = req.body;
  if (!email || !senha) return res.status(400).json({ message: "email and senha required" });
  const exists = await repo().findOneBy({ email });
  if (exists) return res.status(409).json({ message: "email already exists" });
  const hash = await bcrypt.hash(senha, 10);
  const user = repo().create({ email, senhaHash: hash, role: role || "patient" });
  await repo().save(user);
  return res.status(201).json({ id: user.id, email: user.email });
}

export async function login(req: Request, res: Response) {
  const { email, senha } = req.body;
  if (!email || !senha) return res.status(400).json({ message: "email and senha required" });
  const user = await repo().findOneBy({ email });
  if (!user) return res.status(401).json({ message: "invalid credentials" });
  const ok = await bcrypt.compare(senha, user.senhaHash);
  if (!ok) return res.status(401).json({ message: "invalid credentials" });
  const jwtSecret = process.env.JWT_SECRET || "change_me";
  const token = jwt.sign({ sub: user.id, role: user.role }, jwtSecret, { expiresIn: "1h" });
  return res.json({ accessToken: token });
}
