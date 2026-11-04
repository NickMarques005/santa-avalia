import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { EventReportAppearance } from "@/features/reports/types/report.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

// Tudo que o painel precisa saber do evento — o payload é explícito (não depende de contexto de rota),
// então abre igual de dentro do EditEvent, do live, de Avaliações ou da biblioteca.
export interface GenerateReportPanelPayload {
  eventId: string;
  eventName: string;
  // Gate de disponibilidade (RDN §5.2): geração manual só com o evento encerrado; agendar vale em qualquer status.
  eventStatus: EventStatus;
  preset?: ReportPreset;
  // Geração restrita do avaliador (RDN §5.1): só `evaluation`, sempre efêmera, sem agendar nem compartilhar.
  restricted?: boolean;
  // EventSettings.reports.appearance (RDN §7).
  defaultAppearance?: EventReportAppearance;
}

export interface GenerateReportPanelContextValue {
  isOpen: boolean;
  // Mantido depois de fechar (a animação de saída ainda precisa dele); nulo antes da primeira abertura.
  payload: GenerateReportPanelPayload | null;
  open: (payload: GenerateReportPanelPayload) => void;
  close: () => void;
}
