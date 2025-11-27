import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { scheduleConsulta, listConsultas } from "../controllers/consultas.controller";

export const consultasRouter = Router();

import { validateDTO } from "../middlewares/validate";
import { ScheduleConsultaDTO } from "../dtos/schedule-consulta.dto";

consultasRouter.post("/", requireAuth, validateDTO(ScheduleConsultaDTO), scheduleConsulta);
consultasRouter.get("/", requireAuth, listConsultas);
