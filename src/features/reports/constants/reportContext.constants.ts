import type { IconType } from "react-icons";
import { LuCalendarDays, LuPresentation } from "react-icons/lu";
import type { ReportContext, ReportItem } from "@/features/reports/types/report.types";

// O que muda no texto e no filtro entre relatório de evento e de apresentação (espelha os adaptadores do back).
export interface ReportContextConfig {
  // "Evento" / "Apresentação"
  label: string;
  icon: IconType;
  // "o evento" / "a apresentação"
  the: string;
  // "do evento" / "da apresentação"
  of: string;
  // Campo do filtro que guarda a origem.
  originKey: "eventId" | "presentationId";
  // Nome da origem gravado no relatório.
  originNameOf: (report: Pick<ReportItem, "eventName" | "presentationName">) => string | null | undefined;
}

export const REPORT_CONTEXT_CONFIG: Record<ReportContext, ReportContextConfig> = {
  event: { label: "Evento", icon: LuCalendarDays, the: "o evento", of: "do evento", originKey: "eventId", originNameOf: (report) => report.eventName },
  presentation: {
    label: "Apresentação",
    icon: LuPresentation,
    the: "a apresentação",
    of: "da apresentação",
    originKey: "presentationId",
    originNameOf: (report) => report.presentationName,
  },
};

// Relatórios anteriores à apresentação não têm `context`: são de evento.
export const reportContextOf = (report: Pick<ReportItem, "context">): ReportContext => report.context ?? "event";

// "Evento: Feira X" / "Apresentação: Mostra Y" — rótulo e nome da origem de um relatório já gerado.
export const getReportOriginInfo = (report: Pick<ReportItem, "context" | "eventName" | "presentationName">) => {
  const config = REPORT_CONTEXT_CONFIG[reportContextOf(report)];
  return { label: config.label, icon: config.icon, name: config.originNameOf(report) ?? null };
};
