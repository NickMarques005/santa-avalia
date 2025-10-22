import { FilterOption } from "@/shared/types/components/filter.types";

export const evaluationPeriodOptions: FilterOption[] = [
  { label: "Qualquer Período", value: "any" },
  { label: "Hoje", value: "today" },
  { label: "Ontem", value: "yesterday" },
  { label: "Últimos 7 dias", value: "last_7_days" },
  { label: "Últimos 30 dias", value: "last_30_days" },
  { label: "Últimos 90 dias", value: "last_90_days" }
] as const;

export type PeriodFilterValue = typeof evaluationPeriodOptions[number]["value"];