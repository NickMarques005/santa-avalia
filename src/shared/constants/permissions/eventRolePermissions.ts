export const EVENT_ROLE_PERMISSION_DEFINITIONS = [
  { key: "canEditEvent", label: "Editar informações do evento" },
  { key: "canManageMembers", label: "Gerenciar membros" },
  { key: "canPublish", label: "Publicar" },
  { key: "canManageSettings", label: "Gerenciar configurações" },
  { key: "canGrade", label: "Avaliar projetos" },
  { key: "canSubmitProject", label: "Submeter projetos" },
  { key: "canModerateChat", label: "Moderar chat" },
  { key: "canInviteGuests", label: "Adicionar membros" },
  { key: "canViewActivities", label: "Ver atividades do evento" },
  { key: "canExportData", label: "Exportar dados"}
] as const;

export type PermissionKey = typeof EVENT_ROLE_PERMISSION_DEFINITIONS[number]["key"];

// Permissões permitidas para cada tipo de role
export const EVALUATOR_ALLOWED_PERMS = new Set<PermissionKey>([
  "canGrade",
  "canViewActivities",
  "canModerateChat",
  "canExportData"
]);

export const EDITABLE_ROLE_KEYS = ["administrador", "gerente"] as const;