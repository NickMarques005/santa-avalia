export type TabOption<T extends string> = {
  label: string;
  value: T;
  iconName?: string;
};

export type TabVariant = "default" | "light" | "dark" | "subtle";

export type BaseTabsBarProps<T extends string> = {
  tabs: TabOption<T>[];
  activeTab: T;
  onTabChange: (value: T) => void;
  variant?: TabVariant;
};