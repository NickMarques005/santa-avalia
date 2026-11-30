import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SyncSessionFloatingPanelProps {
  isOpen: boolean;
  eventId: string | null;
  // Sessão desatualizada que será sincronizada (e removida ao final).
  source: EventSession | null;
  // Designações atuais da origem — todas são movidas para o destino.
  sourceAssignments: SessionFormAssignmentItem[];
  period?: EventPeriod | null;
  // sessionId -> nº de itens designados (evento inteiro) — define "Em branco"
  // e alimenta a sugestão de destino.
  assignmentCountBySession: ReadonlyMap<string, number>;
  isSubmitting?: boolean;
  onClose: () => void;
  onConfirm: (targetSessionId: string) => void;
}
