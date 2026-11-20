import type { EventStatus } from "@/features/events/types/event.structure.types";

// Agendar só faz sentido antes do fim: depois de encerrado (ou cancelado) o evento nunca mais "encerra" — e aí é só gerar.
export const canScheduleReport = (status: EventStatus) =>
  status === "draft" || status === "upcoming" || status === "in_progress";
