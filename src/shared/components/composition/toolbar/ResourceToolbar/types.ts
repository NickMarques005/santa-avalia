import { ReactNode } from "react";

export interface ResourceToolbarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  showSearch?: boolean;
  leftControls?: ReactNode;
  rightControls?: ReactNode;
  bottomControls?: ReactNode;
  enableResponsiveControls?: boolean;
  className?: string;
}