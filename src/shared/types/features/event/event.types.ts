import { WithAudit } from "../../audit/audit.types";
import { WithLifecycle } from "../../lifecycle/lifecycle.types";
import { AppUser } from "../../user/user.types";
import { EventPeriod } from "../period/period.types";
import { EventSettings } from "./event.settings.types";
import { EventImage, EventLocation, EventStatus } from "./event.structure.types";

export interface AcademicEventBase {
  id: string;
  name: string;
  slug?: string;
  shortDescription?: string;
  description?: string;
  period?: EventPeriod;
  location?: EventLocation | null;
  image?: EventImage | null;
  organizerIds?: string[];
  memberIds: string[];
  conversationIds?: string[];
  disciplineIds?: string[];
  projectIds?: string[];
  settings?: EventSettings;
  isPublished: boolean;
  publishedAt?: string;
  status?: EventStatus;
  // campos tratados pelo backend (não fazem parte em si da entidade no banco de dados)
  members?: EventMember[]; // Membros com dados completos
  organizers?: EventMember[]; // Organizadores com dados completos
}

export type AcademicEvent = WithAudit<WithLifecycle<AcademicEventBase>>;  // auditoria (createdAt, updatedAt) e lifecycle (delete/archive)

export type EventMember = AppUser & {
  isOrganizer?: boolean;
};
