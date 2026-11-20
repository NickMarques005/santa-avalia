import { isEventFinished, type EventStatus } from "@/features/events/types/event.structure.types";
import type { PresentationStatus } from "@/features/presentations/types/presentation.types";
import { canScheduleReport } from "@/features/reports/helpers/canScheduleReport";
import type { EventReportAppearance } from "@/features/reports/types/report.types";
import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";

// O mínimo de um evento que o relatório precisa (AcademicEvent e MyEventItem satisfazem).
export interface ReportEventInfo {
  id: string;
  name: string;
  // Opcional porque o evento carregado pode ainda não ter status — sem ele não há origem.
  status?: EventStatus;
  settings?: { reports?: { appearance?: EventReportAppearance } } | null;
}

// Geração manual só com o evento encerrado (RDN §5.2); antes disso dá pra agendar para quando encerrar.
export function eventReportOrigin(event: ReportEventInfo & { status: EventStatus }): ReportOriginSource;
export function eventReportOrigin(event: ReportEventInfo | null | undefined): ReportOriginSource | null;
export function eventReportOrigin(event: ReportEventInfo | null | undefined): ReportOriginSource | null {
  if (!event?.status) return null;
  const canGenerate = isEventFinished(event.status);
  const canSchedule = canScheduleReport(event.status);
  return {
    context: "event",
    id: event.id,
    name: event.name,
    canGenerate,
    canSchedule,
    generateBlockedReason: canGenerate
      ? null
      : canSchedule
        ? "A geração manual só fica disponível depois que o evento for encerrado — você pode agendar para quando ele encerrar."
        : "A geração manual só fica disponível depois que o evento for encerrado.",
    defaultAppearance: event.settings?.reports?.appearance,
  };
}

// Apresentação: só encerrada e sem agendamento (D3/D7). Sem padrão próprio de aparência.
export function presentationReportOrigin(presentation: { id: string; name: string; status: PresentationStatus }): ReportOriginSource {
  const canGenerate = presentation.status === "finished";
  return {
    context: "presentation",
    id: presentation.id,
    name: presentation.name,
    canGenerate,
    canSchedule: false,
    generateBlockedReason: canGenerate ? null : "A geração só fica disponível depois que a apresentação for encerrada.",
  };
}
