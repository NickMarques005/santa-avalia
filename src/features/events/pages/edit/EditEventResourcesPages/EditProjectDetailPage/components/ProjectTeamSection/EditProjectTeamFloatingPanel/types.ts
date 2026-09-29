import type { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";

export interface EditProjectTeamFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string | null;
  project: EditProjectItem;
}
