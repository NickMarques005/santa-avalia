export type ActivitySeverity = "info" | "warning" | "critical";

export interface ActivityEntityBase {
  type: string;
  label?: string;
}

export interface ActivityBase {
  id: string;
  message: string;
  actorName?: string;
  severity?: ActivitySeverity;
  isRead: boolean;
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
}

export type UserActivityKind =
  | "user-profile-updated"
  | "user-password-changed"
  | "user-notification-received"
  | "user-task-assigned"
  | "user-message-received";

export interface UserActivityEntity extends ActivityEntityBase {
  type: "user" | "task" | "notification";
}

export interface UserActivity extends ActivityBase {
  activityType: "user";
  kind: UserActivityKind;
  userId: string;
  entity: UserActivityEntity;
}

export type EventActivityKind =
  | "project-created"
  | "project-updated"
  | "project-deleted"
  | "evaluation-created"
  | "evaluation-updated"
  | "evaluation-published"
  | "form-created"
  | "form-updated"
  | "form-submitted"
  | "form-builder-created"
  | "form-builder-updated"
  | "chat-message-sent"
  | "event-settings-updated"
  | "manage-user-added"
  | "manage-user-removed"
  | "manage-user-role-changed"
  | "resource-uploaded"
  | "report-generated";

export type EventActivityScope =
  | "project"
  | "evaluation"
  | "manage-user"
  | "form-builder"
  | "form"
  | "event-settings"
  | "chat"
  | "resource"
  | "report"
  | "default"
  | "task";

export interface EventActivityResources {
  projectId?: string;
  evaluationId?: string;
  disciplineId?: string;
  reportId?: string;
  formId?: string;
  formBuilderId?: string;
  resourceId?: string;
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
