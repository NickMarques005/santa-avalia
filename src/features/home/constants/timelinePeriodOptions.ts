import { TimelinePeriodKey } from "@/shared/types/features/period/period.types";

export const TIMELINE_PERIOD_OPTIONS: { value: TimelinePeriodKey; label: string }[] = [
    { value: "last24h",    label: "Últimas 24h"   },
    { value: "last7days",  label: "Últimos 7 dias" },
    { value: "last30days", label: "Últimos 30 dias" },
    { value: "semester",   label: "Semestre"        },
    { value: "year",       label: "Ano"             },
];

/** Label do total exibida no subtítulo do card */
export const PERIOD_TOTAL_LABEL: Record<TimelinePeriodKey, string> = {
    last24h:    "nas últimas 24 horas",
    last7days:  "nos últimos 7 dias",
    last30days: "nos últimos 30 dias",
    semester:   "no semestre",
    year:       "no ano",
};