// Página pública do magic link de relatório (RDN Relatórios §10). O backend
// monta a URL como `${FRONTEND_BASE_URL}/relatorio/{token}` (reportShare.service),
// então esse prefixo e o parâmetro `:token` são um contrato — não renomear
// sem mudar o backend junto.
const ROOT = "relatorio";

export const PublicReportPaths = {
  ROOT,
  VIEW: ":token",
} as const;

export const CompletePublicReportPaths = {
  ROOT: `/${ROOT}`,
  VIEW: `/${ROOT}/:token`,
} as const;
