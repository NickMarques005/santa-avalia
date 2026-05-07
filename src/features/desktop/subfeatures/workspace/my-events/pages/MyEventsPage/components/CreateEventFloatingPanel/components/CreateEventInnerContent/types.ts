import { CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";

export type CreateEventInnerContentProps = {
  onClose?: () => void;
};

export interface CreateEventInnerContentViewProps {
  activeTab: CreateEventTabType;
  previousTab: CreateEventTabType | null;
  onTabChange: (tab: CreateEventTabType) => void;
  requestClose: () => void;
  handleCreateEvent: () => void;
  isSubmitLoading: boolean;
  submitDisabled: boolean;
}