import type { EventPeriod } from "@/shared/types/common/period/period.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface AssignToSessionFloatingPanelProps {
  isOpen: boolean;
  item: SessionFormAssignmentItem | null;
  sessions: EventSession[];
  period?: EventPeriod | null;
  onClose: () => void;
  onSelectSession: (sessionId: string) => void;
}
