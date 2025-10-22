import { AppRoles } from "../../auth/userRole.types";
import { DynamicImage } from "../image/image.types";

export type EventStatus =
  | "draft"
  | "upcoming"
  | "in_progress"
  | "completed"
  | "cancelled";
export type EventVisibility = "public" | "private" | "unlisted";

/** papéis usados nas permissões do evento */
export type EventRole = "organizador" | AppRoles;

/** imagem de ilustração do evento (url explicita + metadados leves) */
export type EventImage = DynamicImage;

export interface EventLocation {
  name?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
}