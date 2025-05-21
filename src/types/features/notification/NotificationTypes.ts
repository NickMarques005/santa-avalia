import { SenderData } from "../chat/ChatTypes";
import { FormInvitation } from "../form/FormTypes";

/**
 * Tipos de notificação
 *  */ 
export type NotificationType = "chat" | "form" | "event" | "solicitation" | "update";

/**
 * Ações possíveis em uma notificação de formulário
 */
 export type FormNotificationAction = 
 | "message"         // nova mensagem no chat do formulário
 | "edit"            // alteração feita no formulário
 | "member_invite";  // convite de novo membro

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
  sender: SenderData;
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
    sender?: SenderData;          // para "message" ou "edit"
    messagePreview?: string;      // para "message"
    invite?: FormInvitation;       // para "member_invite"
    changedFields?: string[];     // para "edit"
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
};

/**
 * Propriedades específicas da notificação
 */ 
export interface NotificationProperties<T extends NotificationType = NotificationType> {
  type: T;
  content: NotificationContentMap[T];
}

/**
 * Estrutura principal da notificação
 */ 
export interface NotificationStructure<T extends NotificationType = NotificationType> {
  id: string;
  title: string;
  message?: string;
  new: boolean;
  properties: NotificationProperties<T>;
  createdAt: string;
  updatedAt?: string;
}
