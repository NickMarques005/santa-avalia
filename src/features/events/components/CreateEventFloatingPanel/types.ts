import { CreateEventTabType } from "@/features/events/constants/createEventTab.options";

export interface CreateEventFloatinPanelInnerContentProps {
  activeTab: CreateEventTabType;
  previousTab: CreateEventTabType | null;
  onClose?: () => void;
  onTabChange: (tab: CreateEventTabType) => void;
}

export interface CreateEventFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
}
