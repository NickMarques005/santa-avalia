import type { ResourceType } from "../../types";

export interface ResourcesListFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  type: ResourceType;
}
