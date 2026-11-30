import { CompactDefaultUser } from "../../../shared/types/user/user.types";

export type ActivitySeverity = "info" | "warning" | "critical";

export interface ActivityEntityBase {
  type: string;
  label?: string;
  avatarUrl?: string;
}

export type ActivityActor = CompactDefaultUser;

export interface ActivityBase {
  id: string;
  message: string;
  actor?: ActivityActor; // ausente só em AppActivity (sistema é o ator)
  severity: ActivitySeverity; // sempre derivada no backend, nunca vinda do cliente
  createdAt: string;
  entity: ActivityEntityBase;
}

export type AppActivityKind =
  | "system-maintenance"
  | "system-update"
  | "system-announcement"
  | "system-alert";

export interface AppActivityEntity extends ActivityEntityBase {
  type: "system" | "notification";
}

export interface AppActivity extends ActivityBase {
  activityType: "app";
  kind: AppActivityKind;
  entity: AppActivityEntity;
  // sem isRead — leitura via ActivityLastSeen(scope:"global"), mesmo watermark de EventActivity
}

export type UserActivityKind =
  | "user-profile-updated"
  | "user-password-changed"
  | "user-notification-received"
  | "user-task-assigned"
  | "user-message-received";

export interface UserActivityEntity extends ActivityEntityBase {
  type: "user" | "notification" | EventActivityScope;
}

export interface UserActivity extends ActivityBase {
  activityType: "user";
  kind: UserActivityKind;
  userId: string; // único dono/leitor
  entity: UserActivityEntity;
  isRead: boolean;
}

export type EventActivityKind =
  | "event-info-updated"
  | "event-archived"
  | "event-unarchived"
  | "event-deleted"
  | "event-published"
  | "event-unpublished"
  | "event-emergency-unpublished"
  | "event-started"
  | "event-completed"
  | "event-cancelled"
  | "event-reopened"
  | "event-extended"
  | "event-results-published"
  | "event-results-unpublished"
  | "event-lifecycle-failed"
  | "project-created"
  | "project-updated"
  | "project-deleted"
  | "evaluation-created"
  | "evaluation-updated"
  | "evaluation-published"
  | "form-created"
  | "form-updated"
  | "form-submitted"
  | "form-attached-to-project"
  | "form-detached-from-project"
  | "form-builder-created"
  | "form-builder-updated"
  | "event-settings-updated"
  | "manage-user-added"
  | "manage-user-removed"
  | "manage-user-role-changed"
  | "resource-uploaded"
  | "report-generated"
  | "task-created"
  | "task-completed"
  | "task-updated"
  | "task-blocked"
  | "task-deleted";

export type EventActivityScope =
  | "event-info"
  | "project"
  | "evaluation"
  | "manage-user"
  | "form-builder"
  | "form"
  | "event-settings"
  | "resource"
  | "report"
  | "default"
  | "task"
  | "discipline";

export interface EventActivityResources {
  projectId?: string;
  evaluationId?: string;
  disciplineId?: string;
  reportId?: string;
  formId?: string;
  formBuilderId?: string;
  resourceId?: string;
  taskId?: string;
}

export interface EventActivityEntity extends ActivityEntityBase {
  type: EventActivityScope;
}

export interface EventActivity extends ActivityBase {
  activityType: "event";
  kind: EventActivityKind;
  scope: EventActivityScope;
  eventId: string;
  resources?: EventActivityResources;
  entity: EventActivityEntity;
}

export type Activity = AppActivity | UserActivity | EventActivity;

export type ActivityTimeRange =
  | "today"
  | "this-week"
  | "this-month"
  | "this-semester"
  | "this-year"
  | "all";

export interface ActivityTimeRangeOption {
  value: ActivityTimeRange;
  label: string;
}

export interface EventActivityFilters {
  timeRange: ActivityTimeRange;
  scope: EventActivityScope | "all";
  isRead?: boolean;
}

export type ActivityEntityType =
  | EventActivityScope
  | "system"
  | "notification"
  | "user"
  | "task";
