import { TabOption, TabVariant } from "@/shared/types/components/tab.types";

export type BaseTabsBarProps<T extends string> = {
  tabs: TabOption<T>[];
  activeTab: T;
  onTabChange: (value: T) => void;
  variant?: TabVariant;
};