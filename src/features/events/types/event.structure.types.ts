import { AppRoles } from "../../../shared/types/auth/userRole.types";
import { DynamicImage } from "../../../shared/types/features/image/image.types";

export type EventStatus =
  | "draft"
  | "upcoming"
  | "in_progress"
  | "closed"
  | "completed"
  | "cancelled";

/**
 * `closed` = encerrado (o evento acabou); `completed` = concluído (encerrado E com as tarefas principais 100%,
 * promoção automática no backend). Para regras do tipo "o evento já terminou" os dois valem igual.
 */
export const isEventFinished = (status?: string | null): boolean =>
  status === "closed" || status === "completed";
export type EventVisibility = "public" | "internal" | "private" | "unlisted";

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