import { useMemo } from "react";
import type { ReportCounts } from "@/features/reports/types/report.types";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { REPORT_STATS_CONFIG, ReportStatKey } from "../constants/reportStats.constants";

export interface ReportStatResult {
  key: ReportStatKey;
  icon: (typeof REPORT_STATS_CONFIG)[number]["icon"];
  label: string;
  value: string | number;
}

// Recebe os totais do servidor (useReportCounts) — a lista principal é paginada, então não dá pra contar em memória.
export const useReportStats = (counts?: ReportCounts): ReportStatResult[] =>
  useMemo(() => {
    const values: Record<ReportStatKey, string | number> = {
      total: counts?.total ?? 0,
      manual: counts?.byOrigin.manual ?? 0,
      scheduled: counts?.byOrigin.scheduled ?? 0,
      auto: counts?.byOrigin.auto ?? 0,
      size: formatReportFileSize(counts?.totalSizeKb),
    };
    return REPORT_STATS_CONFIG.map((config) => ({ ...config, value: values[config.key] }));
  }, [counts]);
