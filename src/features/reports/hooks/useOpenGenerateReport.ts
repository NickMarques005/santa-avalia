import { useCallback } from "react";
import { useGenerateReportPanel } from "@/app/contexts/global/app/report/GenerateReportPanelContext";
import type { ReportType } from "@/features/reports/types/report.types";
import type { ReportOriginSource } from "@/features/reports/types/reportOrigin.types";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

export interface OpenGenerateReportOptions {
  preset?: ReportPreset;
  // Atalho: abre já com o tipo escolhido (todas as peças, PDF). `preset` vence.
  type?: ReportType;
  // Geração restrita do avaliador (RDN §5.1).
  restricted?: boolean;
}

const presetForType = (type: ReportType): ReportPreset => ({ id: `type-${type}`, title: "", type, format: "pdf" });

// Único jeito de abrir o painel global "Gerar relatório" a partir de uma tela de evento ou apresentação — a origem vem
// de `eventReportOrigin` / `presentationReportOrigin` (null = origem ainda incompleta, o painel não abre).
// Sem origem (ex.: biblioteca) a tela navega para /biblioteca/relatorios/criar, que tem o seletor.
export function useOpenGenerateReport() {
  const { open } = useGenerateReportPanel();

  return useCallback(
    (origin: ReportOriginSource | null, { preset, type, restricted }: OpenGenerateReportOptions = {}) => {
      if (!origin) return;
      open({ origin, restricted, preset: preset ?? (type ? presetForType(type) : undefined) });
    },
    [open],
  );
}
