import { CreateEventTabType } from "@/features/events/constants/createEventTab.options";

export interface CreateEventTabBarProps {
  activeTab: CreateEventTabType;
  onTabChange: (tab: CreateEventTabType) => void;
  className?: string;
};