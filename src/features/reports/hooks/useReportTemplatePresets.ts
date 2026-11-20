import { useMemo } from "react";
import { builtinReportPresets } from "@/features/reports/constants/reportPresets.constants";
import { presetFromTemplate } from "@/features/reports/helpers/reportPreset.helpers";
import { useListReportTemplates } from "@/features/templates/services/report/reportTemplateApi";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import type { ReportContext } from "@/features/reports/types/report.types";

const SAVED_PRESETS_LIMIT = 6;

// Pontos de partida para gerar um relatório: os templates mais usados do usuário (próprios + compartilhados)
// e os modelos prontos do app, só do contexto da origem. Alimenta a página /criar e a aba Relatórios do evento.
export function useReportTemplatePresets(context: ReportContext) {
  const query = useListReportTemplates({ limit: SAVED_PRESETS_LIMIT, sort: "mostUsed", context });
  const builtin = useMemo(() => builtinReportPresets(context), [context]);

  const saved = useMemo<ReportPreset[]>(() => (query.data?.data ?? []).map(presetFromTemplate), [query.data]);
  const presets = useMemo(() => [...saved, ...builtin], [saved, builtin]);

  return { presets, saved, builtin, isLoadingSaved: query.isLoading };
}
