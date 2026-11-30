import { EventRole } from "./event.structure.types";

export const EVENT_ROLE_PERMISSIONS = [
  "canEditEvent",
  "canManageMembers",
  "canPublish",
  "canManageSettings",
  "canGrade",
  "canManageResources",
  "canInviteGuests",
  "canViewActivities",
  "canExportData",
  "canManageSessions",
  "canManageEvaluations",
  "canGenerateReports"
] as const;

export type EventPermissionKey = (typeof EVENT_ROLE_PERMISSIONS)[number];

// Conjunto de permissões atribuíveis a um papel dentro do evento
export interface EventRolePermissions {
  // Pode editar nome, datas e descrição do evento
  canEditEvent: boolean;
  // Pode convidar e remover membros do evento
  canManageMembers: boolean;
  // Pode publicar e despublicar o evento
  canPublish: boolean;
  // Pode alterar as configurações gerais (EventSettings)
  canManageSettings: boolean;
  // Pode realizar e submeter avaliações de projetos
  canGrade?: boolean;
  // Pode criar, editar e remover projetos, formulários e disciplinas do evento
  canManageResources?: boolean;
  // Pode enviar convites para novos usuários participarem
  canInviteGuests?: boolean;
  // Pode visualizar o log de atividades do evento
  canViewActivities?: boolean;
  // Pode exportar dados do evento (respostas, relatórios, etc.)
  canExportData?: boolean;
  // Pode entrar no modo edição de Sessões (designar projetos/formulários
  // por drag-and-drop, editar título/descrição/local de uma sessão)
  canManageSessions?: boolean;
  // Pode bloquear/desbloquear, reabrir, marcar não compareceu e descartar avaliações de terceiros
  canManageEvaluations?: boolean;
  // Pode solicitar geração de relatórios (progress/RDN-reports-postevento.md
  // §5.1) — acesso pleno a todos os tipos/ações. Sem isso, avaliador só gera
  // se `EventSettings.reports.allowEvaluatorSelfReports` liberar a geração
  // restrita (própria avaliação, sempre efêmera).
  canGenerateReports?: boolean;
  // Permissões customizadas definidas pelo organizador do evento
  [customPermission: string]: boolean | undefined;
}

// Mapa de permissões por papel — apenas os papéis e permissões explicitamente
// definidos aqui sobrescrevem os defaults; campos ausentes herdam o padrão do sistema
export type EventRolePermissionsMap = Partial<
  Record<EventRole, Partial<EventRolePermissions>>
>;

// Preset de configuração de permissões.
// default = permissões padrão do sistema
// open    = permissões mais abertas (ex: avaliadores podem editar)
// strict  = permissões restritas (ex: apenas organizador edita)
// custom  = único preset onde `roles` é editável à mão — nos outros, o
//           backend deriva `roles` a partir do preset e rejeita edição manual
//           (ver eventPermissionPresets.ts pros mapas concretos de cada um).
export const EVENT_PERMISSION_PRESETS = ["default", "open", "strict", "custom"] as const;

export type EventPermissionPreset = (typeof EVENT_PERMISSION_PRESETS)[number];