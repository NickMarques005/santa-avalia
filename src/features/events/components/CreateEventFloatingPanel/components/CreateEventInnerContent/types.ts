import { CreateEventTabType } from "@/features/events/constants/createEventTab.options";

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