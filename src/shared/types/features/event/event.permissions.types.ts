import { EventRole } from "./event.structure.types";

export const EVENT_ROLE_PERMISSIONS = [
  "canEditEvent",
  "canManageMembers",
  "canPublish",
  "canManageSettings",
  "canGrade",
  "canSubmitProject",
  "canModerateChat",
  "canInviteGuests",
  "canViewActivities",
  "canExportData"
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
  // Pode submeter projetos ao evento
  canSubmitProject?: boolean;
  // Pode moderar (aprovar/remover) mensagens no chat do evento
  canModerateChat?: boolean;
  // Pode enviar convites para novos usuários participarem
  canInviteGuests?: boolean;
  // Pode visualizar o log de atividades do evento
  canViewActivities?: boolean;
  // Pode exportar dados do evento (respostas, relatórios, etc.)
  canExportData?: boolean;
  // Permissões customizadas definidas pelo organizador do evento
  [customPermission: string]: boolean | undefined;
}

// Mapa de permissões por papel — apenas os papéis e permissões explicitamente
// definidos aqui sobrescrevem os defaults; campos ausentes herdam o padrão do sistema
export type EventRolePermissionsMap = Partial<
  Record<EventRole, Partial<EventRolePermissions>>
>;

// Preset de configuração de permissões
// default = permissões padrão do sistema
// open    = permissões mais abertas (ex: avaliadores podem editar)
// strict  = permissões restritas (ex: apenas organizador edita)
// custom  = mapa de permissões totalmente customizado pelo organizador
export type EventPermissionPreset = "default" | "open" | "strict" | "custom";