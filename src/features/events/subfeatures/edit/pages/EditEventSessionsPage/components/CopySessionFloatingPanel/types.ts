import type {
  EventSession,
  SessionCopyField,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface CopySessionSelection {
  fields: SessionCopyField[];
  assignmentIds: string[];
}

export interface CopySessionFloatingPanelProps {
  isOpen: boolean;
  // Sessão (desatualizada) de onde se copia. null enquanto fechado.
  session: EventSession | null;
  // Designações atuais dessa sessão.
  assignments: SessionFormAssignmentItem[];
  onClose: () => void;
  onConfirm: (selection: CopySessionSelection) => void;
}
