import type {
  EventSession,
  SessionCopyField,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionTransferSelectionProps {
  // Sessão de origem — de onde saem os campos e as designações.
  session: EventSession;
  // Designações atuais da origem (já filtradas para esta sessão).
  assignments: SessionFormAssignmentItem[];
  selectedFields: SessionCopyField[];
  onToggleField: (field: SessionCopyField) => void;
  selectedAssignmentIds: string[];
  onToggleAssignment: (assignmentId: string) => void;
  onToggleAllAssignments: (checked: boolean) => void;
  disabled?: boolean;
}
