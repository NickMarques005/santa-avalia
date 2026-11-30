import { CompactAppUser } from "../../user/types/user.types";
import { EventPeriod } from "../../../shared/types/features/period/period.types";
import { EventCompactResources } from "./event.compact.resources.types";
import { EventLocation } from "./event.structure.types";

export type EventCompactMember = Pick<CompactAppUser, "id" | "name" | "avatar">;

export type EventViewResources = EventCompactResources;

export interface EventViewData {
  id: string;
  name: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  status?: string;
  imageUrl?: string | null;
  period?: EventPeriod | null;
  effectiveStartAt?: string | null;
  effectiveEndAt?: string | null;
  extendedEndAt?: string | null;
  location?: EventLocation | null;
  isPublished: boolean;
  /** Acessível na área pública (publicado, status público, não privado/arquivado). */
  hasPublicPage?: boolean;
  publishedAt?: string | null;
  setupPercent?: number;
  memberCount: number;
  projectCount: number;
  isUserMember: boolean;
  isUserOrganizer: boolean;
  isSaved: boolean;
  isOpenForRegistration: boolean;
  allowsDirectJoin: boolean;
  availableVacancies?: number | null;
  createdAt: string;
  resources: EventViewResources;
}
