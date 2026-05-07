import { TabOption } from "@/shared/types/components/tab.types";

export interface TabNavigationDropdownProps<T extends string> {
  tabs: TabOption<T>[];
  activeTab: T;
  onTabChange: (value: T) => void;
  placeholder?: string;
  variant?: "red" | "black" | "subtle";
  showTabIcon?: boolean;
  showLabel?: boolean;
  triggerIconSize?: number;
  dropdownIconSize?: number;
  dropdownMaxWidth?: number;
  disabled?: boolean;
}