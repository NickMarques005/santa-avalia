import { ResourceActivityPeriodKey } from "@/features/events/subfeatures/edit/types/resource/resource-activity.types";

export const RESOURCE_ACTIVITY_PERIOD_OPTIONS: {
  value: ResourceActivityPeriodKey;
  label: string;
}[] = [
  { value: "last7days", label: "Últimos 7 dias" },
  { value: "last30days", label: "Últimos 30 dias" },
  { value: "all", label: "Evento todo" },
];

/** Label do total exibida no summary do card */
export const RESOURCE_ACTIVITY_PERIOD_TOTAL_LABEL: Record<
  ResourceActivityPeriodKey,
  string
> = {
  last7days: "nos últimos 7 dias",
  last30days: "nos últimos 30 dias",
  all: "desde o início do evento",
};
