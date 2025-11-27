import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { createPaciente, listPacientes, getPaciente } from "../controllers/pacientes.controller";

export const pacientesRouter = Router();

import { allowRoles } from "../middlewares/rbac";
import { validateDTO } from "../middlewares/validate";
import { CreatePacienteDTO } from "../dtos/create-paciente.dto";

pacientesRouter.post("/", requireAuth, allowRoles(["admin","professional"]), validateDTO(CreatePacienteDTO), createPaciente);
pacientesRouter.get("/", requireAuth, listPacientes);
pacientesRouter.get("/:id", requireAuth, getPaciente);
