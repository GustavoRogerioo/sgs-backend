"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.audit = audit;
const data_source_1 = require("../data-source");
const AuditoriaLog_1 = require("../entities/AuditoriaLog");
async function audit(usuarioId, acao, entidade, entidadeId, descricao) {
    try {
        const repo = data_source_1.AppDataSource.getRepository(AuditoriaLog_1.AuditoriaLog);
        const item = repo.create({ usuarioId, acao, entidade, entidadeId, descricao });
        await repo.save(item);
    }
    catch (err) {
        console.error('Audit error:', err);
    }
}
