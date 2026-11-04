import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { EventReportAppearance } from "@/features/reports/types/report.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

export interface GenerateReportFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  eventName: string;
  // Gate de disponibilidade (RDN §5.2): geração manual só com o evento
  // `completed`; agendar continua liberado em qualquer status.
  eventStatus: EventStatus;
  // Modelo aplicado (template salvo, modelo pronto ou atalho de tipo): tipo, formato e peças já marcados.
  preset?: ReportPreset;
  // Geração restrita do avaliador (RDN §5.1): só `evaluation`, sempre efêmera,
  // sem agendar nem compartilhar.
  restricted?: boolean;
  // Aparência padrão do evento (EventSettings.reports.appearance, RDN §7).
  defaultAppearance?: EventReportAppearance;
}
