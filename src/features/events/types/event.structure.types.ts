import { AppRoles } from "../../../shared/types/auth/userRole.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

export type EventStatus =
  | "draft"
  | "upcoming"
  | "in_progress"
  | "completed"
  | "cancelled";
export type EventVisibility = "public" | "authenticated" | "private" | "unlisted";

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

export interface EventSetup {
  // 0–100 calculado pelo backend com base nos campos obrigatórios preenchidos
  percent: number;
  completedSteps?: string[];
  totalSteps?: number;
}