import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

export interface GenerateReportFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  // Evento ou apresentação, com o gate (pode gerar/agendar) e a aparência padrão já resolvidos.
  origin: ReportOriginSource;
  // Modelo aplicado (template salvo, modelo pronto ou atalho de tipo): tipo, formato e peças já marcados.
  preset?: ReportPreset;
  // Geração restrita do avaliador (RDN §5.1): só `evaluation`, sempre efêmera,
  // sem agendar nem compartilhar.
  restricted?: boolean;
}
