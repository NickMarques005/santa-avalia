// Espelha `GoogleFormExportResult` do backend
// (googleFormsIntegration.local.types.ts) — resultado por form de um lote de
// exportação. Tolerante: um form com `success: false` não implica que os
// outros do lote também falharam.
export interface GoogleFormExportResult {
  formId: string;
  title: string;
  success: boolean;
  editUri?: string;
  responderUri?: string;
  warnings?: string[];
  /** Banner do app (URL pública) pra baixar e pôr como cabeçalho — a API não permite. */
  bannerUrl?: string;
  error?: string;
}
