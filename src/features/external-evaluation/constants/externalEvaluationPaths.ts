// Magic link do avaliador externo. O backend monta `${FRONTEND_BASE_URL}/avaliar/{token}` (externalInvite.service),
// então o prefixo e o `:token` são contrato — não renomear sem mudar o backend junto.
const ROOT = "avaliar";

export const ExternalEvaluationPaths = {
  ROOT,
  INVITE: ":token",
  TARGET: ":token/:projectId/:formId",
} as const;

export const externalInvitePath = (token: string) => `/${ROOT}/${encodeURIComponent(token)}`;

export const externalTargetPath = (token: string, projectId: string, formId: string) =>
  `${externalInvitePath(token)}/${projectId}/${formId}`;
