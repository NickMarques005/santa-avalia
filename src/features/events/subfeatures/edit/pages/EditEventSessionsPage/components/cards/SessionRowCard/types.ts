import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";

export type SessionRowCardBadgeTone = "neutral" | "info" | "success" | "warning";

export interface SessionRowCardBadge {
  label: string;
  tone?: SessionRowCardBadgeTone;
}

export interface SessionRowCardProps {
  session: EventSession;
  // Herança título/local/modalidade (RDN — ver resolveSessionDisplayFields.helper.ts).
  period?: EventPeriod | null;
  onClick: () => void;
  className?: string;
  // Modo "seletor" (ex: destino do sincronizar): destaca a linha escolhida e
  // troca o chevron por um check.
  selected?: boolean;
  // Etiquetas curtas sob a linha de horário (ex: "Sugerida", "Em branco").
  badges?: SessionRowCardBadge[];
}
