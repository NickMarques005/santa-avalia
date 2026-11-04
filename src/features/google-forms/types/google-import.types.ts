// Espelha `GoogleFormImportDraftResult` do backend
// (googleFormsIntegration.local.types.ts) — resultado por form de um lote de
// importação como rascunho. Tolerante: `success: false` num form não implica
// que os outros do lote também falharam.
export interface GoogleFormImportDraftResult {
  googleFormId: string;
  title: string;
  success: boolean;
  formId?: string;
  warnings?: string[];
  error?: string;
}
