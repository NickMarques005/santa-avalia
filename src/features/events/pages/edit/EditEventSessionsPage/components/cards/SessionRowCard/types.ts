import type { EventPeriod } from "@/shared/types/features/period/period.types";
import type { EventSession } from "@/features/events/types/edit/session/event-session.types";

export interface SessionRowCardProps {
  session: EventSession;
  // Herança título/local/modalidade (RDN — ver resolveSessionDisplayFields.helper.ts).
  period?: EventPeriod | null;
  onClick: () => void;
  className?: string;
}
