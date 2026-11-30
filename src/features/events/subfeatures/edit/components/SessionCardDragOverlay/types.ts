import type { SessionsDragId } from "@/features/events/helpers/session/sessionsDnd.helpers";
import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionCardDragOverlayProps {
  drag: SessionsDragId;
  assignments: SessionFormAssignmentItem[];
  projectGroups: SessionAssignableProjectGroup[];
}
