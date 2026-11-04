import React from "react";
import { LuChartColumn, LuHash, LuStar } from "react-icons/lu";
import type { IconType } from "react-icons";
import StatCard from "@/shared/components/composition/stat-card/StatCard";
import StatCardGrid from "@/shared/components/composition/stat-card/StatCardGrid";
import { formatReportCell } from "@/features/reports/helpers/formatReportCell";
import type { ReportKeyValueEntry, ReportValueKind } from "@/features/reports/types/reportContent.types";

const ICON_BY_KIND: Partial<Record<ReportValueKind, IconType>> = {
  integer: LuHash,
  score: LuStar,
  percent: LuStar,
};

interface ReportDetailsHighlightsProps {
  highlights: ReportKeyValueEntry[];
  accentColor: string;
}

// Números do resumo do próprio relatório (ver getReportHighlights) — acompanham o tipo do relatório.
const ReportDetailsHighlights: React.FC<ReportDetailsHighlightsProps> = ({ highlights, accentColor }) => {
  if (highlights.length === 0) return null;

  return (
    <StatCardGrid>
      {highlights.map((entry) => (
        <StatCard
          key={entry.label}
          icon={(entry.kind && ICON_BY_KIND[entry.kind]) || LuChartColumn}
          label={entry.label}
          value={formatReportCell(entry.value, entry.kind)}
          accentColor={accentColor}
        />
      ))}
    </StatCardGrid>
  );
};

export default ReportDetailsHighlights;
