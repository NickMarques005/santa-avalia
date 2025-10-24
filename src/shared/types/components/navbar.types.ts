export type NavOption<T extends string> = {
  label: string;
  value: T;
  iconName?: string;
  path: string;
};

export type NavVariant = "default" | "light" | "outlined" | "ghost";