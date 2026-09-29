import { EditEventInfoTabType } from "../../constants/editEventInfoTab.options";

export interface EventInfoTabBarProps {
  activeTab: EditEventInfoTabType;
  onTabChange: (tab: EditEventInfoTabType) => void;
  className?: string;
}
