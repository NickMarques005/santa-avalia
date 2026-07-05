import { CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";

export interface CreateEventTabBarProps {
  activeTab: CreateEventTabType;
  onTabChange: (tab: CreateEventTabType) => void;
  className?: string;
};