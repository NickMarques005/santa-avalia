import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

export interface EditProjectTeamFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string | null;
  project: EditProjectItem;
}
