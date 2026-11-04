import type { IconType } from "react-icons";
import {
  LuBan,
  LuCalendarClock,
  LuCircleCheck,
  LuFilePen,
  LuFlag,
  LuRadio,
} from "react-icons/lu";
import type { EventStatus } from "@/features/events/types/event.structure.types";

// Tom visual do status do evento — as folhas de estilo (cabeçalho, banner, jornada)
// mapeiam cada tom pra uma cor; rótulo e ícone são únicos pra interface inteira.
export type EventStatusTone =
  | "draft"
  | "scheduled"
  | "live"
  | "closed"
  | "completed"
  | "cancelled";

export interface EventStatusDisplay {
  label: string;
  tone: EventStatusTone;
  icon: IconType;
}

const STATUS_DISPLAY: Record<EventStatus, EventStatusDisplay> = {
  draft: { label: "Rascunho", tone: "draft", icon: LuFilePen },
  upcoming: { label: "Agendado", tone: "scheduled", icon: LuCalendarClock },
  in_progress: { label: "Em andamento", tone: "live", icon: LuRadio },
  closed: { label: "Encerrado", tone: "closed", icon: LuFlag },
  completed: { label: "Concluído", tone: "completed", icon: LuCircleCheck },
  cancelled: { label: "Cancelado", tone: "cancelled", icon: LuBan },
};

export function getEventStatusDisplay(
  status?: EventStatus | null,
): EventStatusDisplay {
  return STATUS_DISPLAY[status ?? "draft"] ?? STATUS_DISPLAY.draft;
}
