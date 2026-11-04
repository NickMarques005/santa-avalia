import { useMemo } from "react";
import { BUILTIN_REPORT_PRESETS } from "@/features/reports/constants/reportPresets.constants";
import { presetFromTemplate } from "@/features/reports/helpers/reportPreset.helpers";
import { useListReportTemplates } from "@/features/templates/services/report/reportTemplateApi";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";

const SAVED_PRESETS_LIMIT = 6;

// Pontos de partida para gerar um relatório: os templates mais usados do usuário (próprios + compartilhados)
// e os modelos prontos do app. Alimenta a página /criar e a aba Relatórios do evento.
export function useReportTemplatePresets() {
  const query = useListReportTemplates({ limit: SAVED_PRESETS_LIMIT, sort: "mostUsed" });

  const saved = useMemo<ReportPreset[]>(() => (query.data?.data ?? []).map(presetFromTemplate), [query.data]);
  const presets = useMemo(() => [...saved, ...BUILTIN_REPORT_PRESETS], [saved]);

  return { presets, saved, builtin: BUILTIN_REPORT_PRESETS, isLoadingSaved: query.isLoading };
}
