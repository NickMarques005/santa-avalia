import {
  EventAnalyticSettings,
  EventChatSettings,
  EventNotificationSettings,
  EventRegistrationSettings,
  EventRole,
  EventVisibility,
  RolePermissions,
} from "../../features/event/event.types";
import { EventPeriod } from "../../features/period/period.types";
import { Discipline_CreateEvent_Payload } from "./discipline.payloads";
import { SimpleProject_CreateEvent_Payload } from "./project.payloads";

export type SimpleEventSettings_CreateEvent_Payload = Partial<
  Pick<
    {
      visibility: EventVisibility;
      roles: Partial<Record<EventRole, RolePermissions>>;
    },
    "visibility" | "roles"
  > // visibilidade e permissões de cargos
> & {
  // chat restrito
  chat?: Partial<Pick<EventChatSettings, "enabled" | "retentionDays">>;
  // registration
  registration?: Partial<EventRegistrationSettings>;
  // notifications
  notifications?: Partial<Pick<EventNotificationSettings, "notifyRoles">>;
  // analytics
  analytics?: Partial<Pick<EventAnalyticSettings, "enabled">>;
};

// Criar Evento Payload
export interface CreateEventPayload {
  name: string;
  shortDescription?: string;
  period: EventPeriod;
  location?: {
    name?: string;
    address?: string;
  } | null;
  imageUrl?: string | null;
  organizerId?: string | null;
  memberIds?: string[];
  disciplines?: Discipline_CreateEvent_Payload[];
  projects?: SimpleProject_CreateEvent_Payload[];
  settings?: SimpleEventSettings_CreateEvent_Payload;
}
