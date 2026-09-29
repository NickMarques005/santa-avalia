// Mesmo shape retornado pelo bulk-archive/bulk-delete de qualquer tipo de
// template (só disciplina implementada por enquanto no backend) — contrato
// único pra templateBulkServiceRegistry poder ficar genérico entre os 3 tipos.
export interface BulkTemplateActionResult {
  archived?: string[];
  deleted?: string[];
  failed: { id: string; reason: string }[];
}
