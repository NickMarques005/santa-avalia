import { EventStatus } from "@/shared/types/features/event/event.structure.types";

// adminEventDistribution.constants.ts
export interface EventDistributionSlice {
  key: EventStatus;
  label: string;
  color: string;
}

export const EVENT_DISTRIBUTION_CONFIG: EventDistributionSlice[] = [
  { key: "in_progress", label: "Em andamento", color: "#2563eb" },
  { key: "upcoming", label: "Futuros", color: "#efa947" },
  { key: "completed", label: "Concluídos", color: "#10b981" },
  { key: "draft", label: "Rascunho", color: "#cbd5e1" },
  { key: "cancelled", label: "Cancelados", color: "#f87171" },
];
