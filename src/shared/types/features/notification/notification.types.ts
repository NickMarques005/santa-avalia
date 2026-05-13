import { UserRole } from "../../auth/userRole.types";
import {
  EventInvitationStatus,
  EventInvitationType,
} from "../invitation/eventInvitation.types";

/**
 * Autor da notificação
 */
export interface ActorData {
  id: string;
  name: string;
  avatar?: string;
  role: UserRole;
}

/**
 * Tipos de notificação
 *  */
export type NotificationType =
  | "chat"
  | "form"
  | "event"
  | "solicitation"
  | "update";

/**
 * Ações possíveis em uma notificação de formulário
 */
export type FormNotificationAction =
  | "message" // nova mensagem no chat do formulário
  | "edit" // alteração feita no formulário
  | "member_invite" // convite de novo membro
  | "duplicate" // duplicação do formulário
  | "transform_template" // transformar em template de formulário
  | "submit" // envia formulário
  | "update"; // atualiza formulário

/**
 * Dados comuns a todas as notificações
 */
interface BaseNotificationContent {
  redirectTo?: string; // rota para redirecionamento
  metadata?: Record<string, any>; // dados adicionais genéricos
}

/**
 * Conteúdo para notificação de chat
 */
export interface ChatNotificationData extends BaseNotificationContent {
  actor: ActorData;
  messagePreview?: string;
  conversationId: string;
}

/**
 * Conteúdo para notificação de formulários
 */
export interface FormNotificationData extends BaseNotificationContent {
  formId: string;
  formTitle?: string;
  action: FormNotificationAction;
  // Dados opcionais por tipo de ação
  actor?: ActorData; // para "message" ou "edit"
  messagePreview?: string; // para "message"
  changedFields?: string[]; // para "edit"
}

/**
 *  Conteúdo para notificação de evento
 */
export interface EventNotificationData extends BaseNotificationContent {
  eventId: string;
  eventName: string;
  eventDate: string;
  eventLocation?: string;
}

/**
 * Conteúdo para notificação de convite de evento
 */
export interface EventInvitationNotificationData extends BaseNotificationContent {
  invitationId: string;
  invitationType: EventInvitationType;
  eventId: string;
  eventName: string;
  eventDate?: string;
  eventImage?: string;

  // Quem está fazendo a ação
  actor: {
    id: string;
    name: string;
    avatar?: string;
  };

  status: EventInvitationStatus;

  // Rotas de ação rápida (para toast/popup)
  acceptAction?: string; // URL para aceitar
  rejectAction?: string; // URL para rejeitar
}

/**
 * Conteúdo para notificação de solicitação
 */
export interface SolicitationNotificationData extends BaseNotificationContent {
  solicitationId: string;
  solicitationStatus: "pending" | "approved" | "rejected";
}

/**
 * Conteúdo para notificação de atualização
 */
export interface UpdateNotificationData extends BaseNotificationContent {
  version: string;
  changelogUrl?: string;
  important?: boolean;
}

/**
 * Mapeamento dos tipos de notificação
 */
export type NotificationContentMap = {
  chat: ChatNotificationData;
  form: FormNotificationData;
  event: EventNotificationData;
  solicitation: SolicitationNotificationData;
  update: UpdateNotificationData;
  event_invitation: EventInvitationNotificationData;
};

/**
 * Propriedades específicas da notificação
 */
export interface NotificationProperties<
  T extends NotificationType = NotificationType,
> {
  type: T;
  content: NotificationContentMap[T];
}

/**
 * Estrutura principal da notificação
 */
export interface NotificationStructure<
  T extends NotificationType = NotificationType,
> {
  id: string;
  title: string;
  message?: string;
  read: boolean;
  readAt?: string;
  properties: NotificationProperties<T>;
  new?: boolean;
  createdAt: string;
  updatedAt?: string;
}
