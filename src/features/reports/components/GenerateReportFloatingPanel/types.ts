import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { ReportAppearance, ReportType } from "@/features/reports/types/report.types";

export interface GenerateReportFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  eventName: string;
  // Gate de disponibilidade (RDN §5.2): geração manual só com o evento
  // `completed`; agendar continua liberado em qualquer status.
  eventStatus: EventStatus;
  // Tipo pré-selecionado quando o painel abre por um atalho de tipo.
  initialType?: ReportType;
  // Geração restrita do avaliador (RDN §5.1): só `evaluation`, sempre efêmera,
  // sem agendar nem compartilhar.
  restricted?: boolean;
  // Aparência padrão do evento (EventSettings.reports.appearance, RDN §7).
  defaultAppearance?: ReportAppearance;
}
