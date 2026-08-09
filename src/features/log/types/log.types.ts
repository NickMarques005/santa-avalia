export type LogLevel = "info" | "warn" | "error" | "debug";

export type LogContext =
    | "form"
    | "evaluation"
    | "event"
    | "solicitation"
    | "user"
    | "authentication"
    | "notification";

export type FormActions =
    | "create_form"
    | "update_form"
    | "publish_form"
    | "archive_form"
    | "delete_form";

export type EvaluationActions =
    | "start_evaluation"
    | "submit_evaluation"
    | "update_evaluation"
    | "delete_evaluation";

export type EventActions =
    | "create_event"
    | "update_event"
    | "publish_event"
    | "close_event"
    | "delete_event";

export type SolicitationActions =
    | "create_solicitation"
    | "approve_solicitation"
    | "reject_solicitation"
    | "cancel_solicitation";

export type UserActions =
    | "create_user"
    | "update_user"
    | "delete_user"
    | "reset_password";

export type AuthActions = "login" | "logout";

export type NotificationActions =
    | "send_notification"
    | "read_notification"
    | "delete_notification";

export type SystemAction =
    | FormActions
    | EvaluationActions
    | EventActions
    | SolicitationActions
    | UserActions
    | AuthActions
    | NotificationActions;

export interface FormLogDetails {
    formId: string;
    formTitle: string;
    version?: number;
}

export interface EvaluationLogDetails {
    evaluationId: string;
    eventTitle: string;
    participantName?: string;
}

export interface EventLogDetails {
    eventId: string;
    eventTitle: string;
    participantCount?: number;
}

export interface SolicitationLogDetails {
    solicitationId: string;
    solicitationType: string;
    requesterName?: string;
}

export interface UserLogDetails {
    userId: string;
    userName: string;
    email?: string;
    role?: string;
}

export interface AuthLogDetails {
    userId: string;
    userName: string;
    ip?: string;
    device?: string;
}

export type NotificationChannel = "email" | "push" | "socket";

export interface NotificationLogDetails {
    notificationId: string;
    recipient: string;
    channel?: NotificationChannel;
}

export type SystemLogDetails =
    | { context: "form";           details: FormLogDetails }
    | { context: "evaluation";     details: EvaluationLogDetails }
    | { context: "event";          details: EventLogDetails }
    | { context: "solicitation";   details: SolicitationLogDetails }
    | { context: "user";           details: UserLogDetails }
    | { context: "authentication"; details: AuthLogDetails }
    | { context: "notification";   details: NotificationLogDetails };

interface SystemLogBase {
    id: string;
    userId?: string;
    timestamp: string;
    level: LogLevel;
    action: SystemAction;
    createdAt: string;
    updatedAt?: string;
}

export type SystemLog = SystemLogBase & SystemLogDetails;

export function getLogDetails<C extends LogContext>(
    log: SystemLog,
    context: C,
): Extract<SystemLog, { context: C }>["details"] | null {
    if (log.context !== context) return null;
    return (log as Extract<SystemLog, { context: C }>).details;
}