import { NavLayout, NavOption, NavVariant } from "@/shared/types/components/navbar.types";


export type NavBarProps<T extends string> = {
  options: NavOption<T>[];
  activeValue: T;
  onNavigate?: (value: T, path: string) => void;
  variant?: NavVariant;
  layout?: NavLayout;
  className?: string;
  useRelativePaths?: boolean;
  gridMinColumns?: number;
};