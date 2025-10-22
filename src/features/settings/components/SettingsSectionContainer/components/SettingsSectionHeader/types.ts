import { ReactNode } from "react";

export interface SettingsSectionHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  className?: string;
  variant?: "default" | "danger" | "balloon";
  hasToggleAction?: boolean;
  toggleLabel?: string;
  onToggleClick?: () => void;
  disabled?: boolean;
}