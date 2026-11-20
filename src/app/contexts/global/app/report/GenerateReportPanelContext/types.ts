import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

// Tudo que o painel precisa saber da origem (evento ou apresentação) — o payload é explícito (não depende de
// contexto de rota), então abre igual de dentro do EditEvent, do live, de Avaliações, da apresentação ou da biblioteca.
export interface GenerateReportPanelPayload {
  origin: ReportOriginSource;
  preset?: ReportPreset;
  // Geração restrita do avaliador (RDN §5.1): só `evaluation`, sempre efêmera, sem agendar nem compartilhar.
  restricted?: boolean;
}

export interface GenerateReportPanelContextValue {
  isOpen: boolean;
  // Mantido depois de fechar (a animação de saída ainda precisa dele); nulo antes da primeira abertura.
  payload: GenerateReportPanelPayload | null;
  open: (payload: GenerateReportPanelPayload) => void;
  close: () => void;
}
