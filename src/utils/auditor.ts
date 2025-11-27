import { AppDataSource } from '../data-source';
import { AuditoriaLog } from '../entities/AuditoriaLog';

export async function audit(usuarioId: string, acao: string, entidade: string, entidadeId: string, descricao?: string) {
  try {
    const repo = AppDataSource.getRepository(AuditoriaLog);
    const item = repo.create({ usuarioId, acao, entidade, entidadeId, descricao });
    await repo.save(item);
  } catch (err) {
    console.error('Audit error:', err);
  }
}
