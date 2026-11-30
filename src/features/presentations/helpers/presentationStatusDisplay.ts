import type { IconType } from "react-icons";
import { LuCalendarClock, LuFilePen, LuFlag, LuRadio } from "react-icons/lu";
import type { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { Presentation, CompactPresentation } from "@/features/presentations/types/presentation.types";

// Fonte única de rótulo/ícone/cor do status da apresentação (mesmo papel de eventStatusDisplay).
// "Agendada" não é um status do servidor: é um rascunho com data de início marcada.
export interface PresentationStatusDisplay {
  label: string;
  icon: IconType;
  variant: ResourceBadgeVariant;
}

const DISPLAY = {
  draft: { label: "Rascunho", icon: LuFilePen, variant: "neutral" },
  scheduled: { label: "Agendada", icon: LuCalendarClock, variant: "info" },
  in_progress: { label: "Em andamento", icon: LuRadio, variant: "purple" },
  finished: { label: "Encerrada", icon: LuFlag, variant: "success" },
} satisfies Record<string, PresentationStatusDisplay>;

export function getPresentationStatusDisplay(
  presentation: Pick<Presentation | CompactPresentation, "status" | "period">,
): PresentationStatusDisplay {
  if (presentation.status === "draft" && presentation.period?.startDate) return DISPLAY.scheduled;
  return DISPLAY[presentation.status] ?? DISPLAY.draft;
}
