import { NavOption, NavVariant } from "@/shared/types/components/navbar.types";

export type VerticalNavBarProps<T extends string> = {
  options: NavOption<T>[];
  activeValue: T;
  onNavigate?: (value: T, path: string) => void;
  variant?: NavVariant;
  className?: string;
  useRelativePaths?: boolean;
};