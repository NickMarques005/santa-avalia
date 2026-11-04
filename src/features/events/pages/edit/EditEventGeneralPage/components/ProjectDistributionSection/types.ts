import type { EventGeneralProjects } from "@/features/events/types/event.general.types";
import type { AsyncSectionState } from "../../types/asyncSection.types";

export interface ProjectDistributionSectionProps {
  eventId: string;
  // Evento encerrado/cancelado: a cobertura de avaliadores (preparação) deixa de fazer sentido
  isEventClosed?: boolean;
  // Vem de GET /events/:id/general; ausente enquanto carrega ou em erro (ver `loadState`)
  projects?: EventGeneralProjects;
  loadState?: AsyncSectionState;
}
