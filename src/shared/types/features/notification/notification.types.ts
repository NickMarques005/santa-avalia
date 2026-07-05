// Representa um usuário referenciado dentro do conteúdo de uma notificação
export interface NotificationAppUser {
  id: string;
  name: string;
  avatarUrl?: string;
}

export type NotificationType =
  | "chat"
  | "form"
  | "event"
  | "solicitation"
  | "update"
  | "account"
  | "event_invitation";

export type FormNotificationAction =
  | "message"
  | "edit"
  | "member_invite"
  | "duplicate"
  | "transform_template"
  | "submit"
  | "update";

export type AccountNotificationAction =
  | "account_created"
  | "account_deactivated"
  | "role_changed"
  | "status_changed";

interface BaseNotificationContent {
  redirectTo?: string;
  metadata?: Record<string, unknown>;
}

export interface ChatNotificationData extends BaseNotificationContent {
  sender: NotificationAppUser;
  messagePreview?: string;
  conversationId: string;
}

export interface FormNotificationData extends BaseNotificationContent {
  formId: string;
  formTitle?: string;
  action: FormNotificationAction;
  sender?: NotificationAppUser;
  messagePreview?: string;
  invite?: {
    invitedById: string;
    invitedByName: string;
    inviteeEmail: string;
  };
  changedFields?: string[];
}

export interface EventNotificationData extends BaseNotificationContent {
  eventId: string;
  eventName: string;
  eventDate?: string;
  eventLocation?: string;
  actor?: NotificationAppUser;
}

export interface SolicitationNotificationData extends BaseNotificationContent {
  solicitationId: string;
  solicitationStatus: "pending" | "approved" | "rejected";
  solicitationType?: string;
  rejectionReason?: string;
}

export interface UpdateNotificationData extends BaseNotificationContent {
  version: string;
  changelogUrl?: string;
  important?: boolean;
}

export interface AccountNotificationData extends BaseNotificationContent {
  action: AccountNotificationAction;
  previousRole?: string;
  newRole?: string;
  newStatus?: string;
}

export interface EventInvitationNotificationData extends BaseNotificationContent {
  invitationId: string;
  eventId: string;
  eventName: string;
  invitedBy: NotificationAppUser;
}

export type NotificationContentMap = {
  chat: ChatNotificationData;
  form: FormNotificationData;
  event: EventNotificationData;
  solicitation: SolicitationNotificationData;
  update: UpdateNotificationData;
  account: AccountNotificationData;
  event_invitation: EventInvitationNotificationData;
};

/**
 * Define quais tipos requerem ação explícita do usuário.
 * true  → permanece não lida até ação manual
 * false → marcada como lida automaticamente ao entrar no viewport
 */
export const NOTIFICATION_REQUIRES_ACTION: Record<NotificationType, boolean> = {
  chat: false,
  form: false,
  event: false,
  solicitation: true,
  update: false,
  account: false,
  event_invitation: true,
};

export interface NotificationProperties<
  T extends NotificationType = NotificationType,
> {
  type: T;
  content: NotificationContentMap[T];
}

export interface NotificationData<
  T extends NotificationType = NotificationType,
> {
  id: string;
  title: string;
  message?: string;
  read: boolean;
  readAt: string | null;
  requiresAction: boolean;
  properties: NotificationProperties<T>;
  createdAt: string;
  updatedAt?: string;
}

export interface ListNotificationsResult {
  notifications: NotificationData[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    unread: number;
  };
}

// Eixo 1: status de leitura
export type NotificationReadFilter = "all" | "unread";

// Eixo 2: categoria (agrupa tipos relacionados)
export type NotificationCategoryFilter =
  | "all"
  | "events"
  | "requests"
  | "forms"
  | "others";

/**
 * Mapeia cada categoria para os NotificationType que ela agrupa.
 * Usado tanto no frontend (filtro local de fallback) quanto para
 * construir o query param `types` enviado ao backend.
 */
export const CATEGORY_FILTER_TYPE_MAP: Record<
  Exclude<NotificationCategoryFilter, "all">,
  NotificationType[]
> = {
  events: ["event", "event_invitation"],
  requests: ["solicitation"],
  forms: ["form"],
  others: ["update", "account", "chat"],
};
