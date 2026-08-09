import { WithAudit } from "../../../shared/types/audit/audit.types";
import { WithLifecycle } from "../../../shared/types/lifecycle/lifecycle.types";
import { AppUser } from "../../user/types/user.types";
import { EventPeriod } from "../../../shared/types/features/period/period.types";
import { EventSettings } from "./event.settings.types";
import {
  EventImage,
  EventLocation,
  EventSetup,
  EventStatus,
} from "./event.structure.types";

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
  disciplineIds?: string[];
  projectIds?: string[];
  settings?: EventSettings;
  isPublished: boolean;
  publishedAt?: string;
  status?: EventStatus;
  effectiveStartAt?: string;
  effectiveEndAt?: string;
  // campos computados pelo backend (não são colunas do banco de dados)
  members?: EventMember[];
  organizers?: EventMember[];
  setup?: EventSetup;
}

export type AcademicEvent = WithAudit<WithLifecycle<AcademicEventBase>>; // auditoria (createdAt, updatedAt) e lifecycle (delete/archive)

export type EventMember = AppUser & {
  isOrganizer?: boolean;
};