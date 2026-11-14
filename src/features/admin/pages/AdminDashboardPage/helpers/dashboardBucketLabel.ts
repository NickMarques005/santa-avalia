import { MONTH_LABELS, WEEKDAY_LABELS } from "@/shared/constants/labels/default-period.labels";
import type { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

/** Rótulo do eixo X para o início de um bucket (UTC) — mesmo formato de `groupSubmissionsByPeriod`. */
export function dashboardBucketLabel(period: TimelinePeriodKey, iso: string): string {
  const date = new Date(iso);
  switch (period) {
    case "last24h":
      return `${String(date.getUTCHours()).padStart(2, "0")}h`;
    case "last7days":
      return `${WEEKDAY_LABELS[date.getUTCDay()]} ${date.getUTCDate()}/${date.getUTCMonth() + 1}`;
    case "last30days":
      return `${date.getUTCDate()}/${date.getUTCMonth() + 1}`;
    case "semester":
    case "year":
      return MONTH_LABELS[date.getUTCMonth()];
  }
}
