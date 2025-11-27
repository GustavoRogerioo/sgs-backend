"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scheduleConsulta = scheduleConsulta;
exports.listConsultas = listConsultas;
const data_source_1 = require("../data-source");
const Consulta_1 = require("../entities/Consulta");
const repo = () => data_source_1.AppDataSource.getRepository(Consulta_1.Consulta);
const auditor_1 = require("../utils/auditor");
async function scheduleConsulta(req, res) {
    const { pacienteId, profissionalId, dataHora, motivo } = req.body;
    if (!pacienteId || !profissionalId || !dataHora)
        return res.status(400).json({ message: "missing fields" });
    // Very simple conflict check
    const when = new Date(dataHora);
    const conflict = await repo().findOneBy({ profissionalId, dataHora: when });
    if (conflict)
        return res.status(409).json({ message: "professional not available at this time" });
    const c = repo().create({ pacienteId, profissionalId, dataHora: when, motivo });
    await repo().save(c);
    try {
        await (0, auditor_1.audit)(req.user?.sub || 'system', 'create', 'consulta', c.id, `Agendou consulta ${c.id}`);
    }
    catch (e) { }
    return res.status(201).json(c);
}
async function listConsultas(req, res) {
    const list = await repo().find({ take: 100 });
    return res.json(list);
}
