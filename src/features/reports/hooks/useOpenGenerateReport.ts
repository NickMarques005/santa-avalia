import { useCallback } from "react";
import { useGenerateReportPanel } from "@/app/contexts/global/app/report/GenerateReportPanelContext";
import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { EventReportAppearance, ReportType } from "@/features/reports/types/report.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

// O mínimo de um evento que o painel de geração precisa (AcademicEvent e MyEventItem satisfazem).
export interface GenerateReportEventInfo {
  id: string;
  name: string;
  // Opcional porque o evento carregado pode ainda não ter status — sem ele o painel não abre.
  status?: EventStatus;
  settings?: { reports?: { appearance?: EventReportAppearance } } | null;
}

export interface OpenGenerateReportOptions {
  preset?: ReportPreset;
  // Atalho: abre já com o tipo escolhido (todas as peças, PDF). `preset` vence.
  type?: ReportType;
  // Geração restrita do avaliador (RDN §5.1).
  restricted?: boolean;
}

const presetForType = (type: ReportType): ReportPreset => ({ id: `type-${type}`, title: "", type, format: "pdf" });

// Único jeito de abrir o painel global "Gerar relatório" a partir de uma tela de evento/avaliações.
// Sem evento (ex.: biblioteca) a tela navega para /biblioteca/relatorios/criar, que tem o seletor de evento.
export function useOpenGenerateReport() {
  const { open } = useGenerateReportPanel();

  return useCallback(
    (event: GenerateReportEventInfo, { preset, type, restricted }: OpenGenerateReportOptions = {}) => {
      if (!event.status) return;
      open({
        eventId: event.id,
        eventName: event.name,
        eventStatus: event.status,
        defaultAppearance: event.settings?.reports?.appearance,
        restricted,
        preset: preset ?? (type ? presetForType(type) : undefined),
      });
    },
    [open],
  );
}
