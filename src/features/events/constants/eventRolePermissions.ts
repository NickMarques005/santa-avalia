export const EVENT_ROLE_PERMISSION_DEFINITIONS = [
  { key: "canEditEvent", label: "Editar informações do evento" },
  { key: "canManageMembers", label: "Gerenciar membros" },
  { key: "canPublish", label: "Publicar" },
  { key: "canManageSettings", label: "Gerenciar configurações" },
  { key: "canGrade", label: "Avaliar projetos" },
  { key: "canManageResources", label: "Gerenciar recursos" },
  { key: "canInviteGuests", label: "Adicionar membros" },
  { key: "canViewActivities", label: "Ver atividades do evento" },
  { key: "canExportData", label: "Exportar dados"},
  { key: "canManageSessions", label: "Gerenciar sessões" },
  { key: "canManageEvaluations", label: "Gerenciar avaliações" },
  { key: "canGenerateReports", label: "Gerar relatórios" }
] as const;

export type PermissionKey = typeof EVENT_ROLE_PERMISSION_DEFINITIONS[number]["key"];

// Permissões permitidas para cada tipo de role. canManageResources e
// canInviteGuests entraram aqui junto com o preset "Aberto" (avaliador ganha
// as duas nesse preset) — sem isso a matriz de Custom trava essas células
// pro avaliador mesmo com o valor true vindo do preset.
export const EVALUATOR_ALLOWED_PERMS = new Set<PermissionKey>([
  "canGrade",
  "canViewActivities",
  "canExportData",
  "canManageResources",
  "canInviteGuests",
  "canManageSessions",
  "canGenerateReports",
]);

export const EDITABLE_ROLE_KEYS = ["administrador", "gerente"] as const;