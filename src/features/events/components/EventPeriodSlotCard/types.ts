import { EventPeriodSlot } from "@/shared/types/features/period/period.types";

export interface EventPeriodSlotCardProps
  extends Pick<React.HTMLAttributes<HTMLElement>, "onMouseEnter" | "onMouseLeave"> {
  slot: EventPeriodSlot;
  colorIndex?: number;
  // Quantas vezes o horário acontece no período (só exibido nos recorrentes)
  occurrences?: number;
}