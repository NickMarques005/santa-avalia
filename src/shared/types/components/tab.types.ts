export type TabOption<T extends string> = {
  label: string;
  value: T;
  iconName?: string;
};

export type TabVariant = "default" | "light" | "dark" | "subtle";