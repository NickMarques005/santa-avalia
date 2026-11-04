import { ReactNode } from "react";

export interface SettingsMainHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}