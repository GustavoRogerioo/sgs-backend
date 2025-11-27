"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPaciente = createPaciente;
exports.listPacientes = listPacientes;
exports.getPaciente = getPaciente;
const data_source_1 = require("../data-source");
const Paciente_1 = require("../entities/Paciente");
const repo = () => data_source_1.AppDataSource.getRepository(Paciente_1.Paciente);
const auditor_1 = require("../utils/auditor");
async function createPaciente(req, res) {
    const { nome, cpf, dataNascimento } = req.body;
    if (!nome || !cpf)
        return res.status(400).json({ message: "nome and cpf required" });
    const exists = await repo().findOneBy({ cpf });
    if (exists)
        return res.status(409).json({ message: "cpf already registered" });
    const paciente = repo().create({ nome, cpf, dataNascimento });
    await repo().save(paciente);
    // auditoria
    try {
        await (0, auditor_1.audit)(req.user?.sub || 'system', 'create', 'paciente', paciente.id, `Criou paciente ${paciente.nome}`);
    }
    catch (e) { }
    return res.status(201).json(paciente);
}
async function listPacientes(req, res) {
    const pacientes = await repo().find({ take: 50 });
    return res.json(pacientes);
}
async function getPaciente(req, res) {
    const { id } = req.params;
    const p = await repo().findOneBy({ id });
    if (!p)
        return res.status(404).json({ message: "not found" });
    return res.json(p);
}
