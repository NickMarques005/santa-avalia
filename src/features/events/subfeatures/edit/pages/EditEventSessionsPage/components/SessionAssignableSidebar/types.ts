import { ReactNode } from "react";
import type {
  SessionAssignableProjectGroup,
  SessionFormAssignmentItem,
} from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";

export interface SessionAssignableSidebarProps {
  open: boolean;
  onClose: () => void;
  projectGroups: SessionAssignableProjectGroup[];
  renderAssignment: (item: SessionFormAssignmentItem) => ReactNode;
}
