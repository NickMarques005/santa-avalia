import type { CSSProperties } from "react";
import type { EventPeriodSlot } from "@/shared/types/features/period/period.types";

// Paleta dos horários da agenda — fonte única pro card do horário, o calendário e o
// painel de hover (o mesmo índice pinta o mesmo horário em todos).
export interface PeriodSlotColor {
  solid: string;
  tint: string;
  text: string;
  border: string;
}

const PERIOD_SLOT_COLORS: PeriodSlotColor[] = [
  { solid: "#e22948", tint: "rgba(226,41,72,0.09)", text: "#b91c3a", border: "rgba(226,41,72,0.22)" },
  { solid: "#4f46e5", tint: "rgba(79,70,229,0.09)", text: "#3730a3", border: "rgba(79,70,229,0.22)" },
  { solid: "#0284c7", tint: "rgba(2,132,199,0.09)", text: "#0369a1", border: "rgba(2,132,199,0.22)" },
  { solid: "#d97706", tint: "rgba(217,119,6,0.09)", text: "#b45309", border: "rgba(217,119,6,0.22)" },
  { solid: "#16a34a", tint: "rgba(22,163,74,0.09)", text: "#15803d", border: "rgba(22,163,74,0.22)" },
  { solid: "#9333ea", tint: "rgba(147,51,234,0.09)", text: "#7e22ce", border: "rgba(147,51,234,0.22)" },
  { solid: "#0891b2", tint: "rgba(8,145,178,0.09)", text: "#0e7490", border: "rgba(8,145,178,0.22)" },
  { solid: "#dc2626", tint: "rgba(220,38,38,0.09)", text: "#b91c1c", border: "rgba(220,38,38,0.22)" },
];

export const getPeriodSlotColor = (index: number): PeriodSlotColor =>
  PERIOD_SLOT_COLORS[index % PERIOD_SLOT_COLORS.length];

// Variáveis CSS que os componentes da agenda leem (--slot-solid etc.)
export const periodSlotColorVars = (color: PeriodSlotColor) =>
  ({
    "--slot-solid": color.solid,
    "--slot-tint": color.tint,
    "--slot-text": color.text,
    "--slot-border": color.border,
  }) as CSSProperties;

export const WEEKDAY_SHORT_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

export function getPeriodSlotRecurrenceLabel(
  slot: Pick<EventPeriodSlot, "recurrence" | "interval">,
): string {
  if (slot.recurrence === "single") return "Único";
  if (slot.recurrence === "weekly") return "Semanal";
  return slot.interval && slot.interval > 1 ? `A cada ${slot.interval} dias` : "Diário";
}

const toMinutes = (time: string): number | null => {
  const [h, m] = time.split(":").map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
};

// "1h 30min" · "45min" · null se o horário for inválido/virar o dia
export function getPeriodSlotDurationLabel(startTime: string, endTime: string): string | null {
  const start = toMinutes(startTime);
  const end = toMinutes(endTime);
  if (start === null || end === null || end <= start) return null;
  const total = end - start;
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (!hours) return `${minutes}min`;
  return minutes ? `${hours}h ${minutes}min` : `${hours}h`;
}
