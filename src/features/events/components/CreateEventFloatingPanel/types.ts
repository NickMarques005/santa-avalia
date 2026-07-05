import { CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";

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
