// Representa um usuário referenciado dentro do conteúdo de uma notificação
export interface NotificationAppUser {
  id: string;
  name: string;
  avatarUrl?: string;
}

export type TaskNotificationKind = "assigned" | "due_soon" | "overdue";

export type NotificationType =
  | "form"
  | "event"
  | "solicitation"
  | "update"
  | "account"
  | "event_invitation"
  | "event_entry_request"
  | "task"
  | "presentation";

// Estado de um convite/solicitação de entrada em evento (mesmo registro
// EventInvitation no backend, resolvido por invitationId). "pending" é o
// estado enquanto a ação ainda não foi tomada; os demais são terminais.
// Notificações antigas sem esse campo (criadas antes dessa mudança) devem
// ser tratadas como "pending" por padrão.
export type InviteStatus = "pending" | "accepted" | "rejected" | "cancelled";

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
  inviteStatus?: InviteStatus;
}

// Solicitação de entrada em evento (entry_request) — recebida pelos
// organizadores quando alguém pede pra entrar num evento que exige
// aprovação. Resolvida pelos mesmos endpoints accept/reject de
// EventInvitationNotificationData (mesmo invitationId).
export interface EventEntryRequestNotificationData extends BaseNotificationContent {
  invitationId: string;
  eventId: string;
  eventName: string;
  requestedBy: NotificationAppUser;
  inviteStatus?: InviteStatus;
}

// Notificação de tarefa — assigned (designado à tarefa), due_soon (prazo hoje)
// ou overdue (prazo já passou). eventId ausente = tarefa pessoal.
export interface TaskNotificationData extends BaseNotificationContent {
  taskId: string;
  taskTitle: string;
  eventId?: string;
  kind: TaskNotificationKind;
  assignedBy?: NotificationAppUser;
}

// Hoje só "a apresentação começou" (trigger presentation_started).
export interface PresentationNotificationData extends BaseNotificationContent {
  presentationId: string;
  presentationName: string;
  actor?: NotificationAppUser;
}

export type NotificationContentMap = {
  form: FormNotificationData;
  event: EventNotificationData;
  solicitation: SolicitationNotificationData;
  update: UpdateNotificationData;
  account: AccountNotificationData;
  event_invitation: EventInvitationNotificationData;
  event_entry_request: EventEntryRequestNotificationData;
  task: TaskNotificationData;
  presentation: PresentationNotificationData;
};

/**
 * Define quais tipos requerem ação explícita do usuário.
 * true  → permanece não lida até ação manual
 * false → marcada como lida automaticamente ao entrar no viewport
 */
export const NOTIFICATION_REQUIRES_ACTION: Record<NotificationType, boolean> = {
  form: false,
  event: false,
  solicitation: true,
  update: false,
  account: false,
  event_invitation: true,
  event_entry_request: true,
  task: false,
  presentation: false,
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
  // Aviso do andamento do evento: só no painel "Notificações do Evento" (fora da lista e do contador globais).
  liveOnly?: boolean;
  properties: NotificationProperties<T>;
  // Gatilho da política no back (ex.: "evaluation_assigned"); decide a aba (group).
  trigger: string;
  group: NotificationGroup;
  // Imagens atuais do evento/projeto citados (o back busca ao listar).
  media?: NotificationMedia;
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

// Aba da lista — o back classifica cada notificação pelo gatilho.
export type NotificationGroup = "events" | "evaluations" | "requests" | "others";

export interface NotificationMedia {
  eventImageUrl?: string;
  projectImageUrl?: string;
  projectName?: string;
}

// Eixo 2: aba ("all" = sem filtro)
export type NotificationCategoryFilter = "all" | NotificationGroup;
