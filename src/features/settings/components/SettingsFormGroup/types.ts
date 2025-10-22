import { ReactNode } from "react";

export interface SettingsFormGroupProps {
  label: string;
  htmlFor: string;
  description?: string;
  children: ReactNode;
  className?: string;
}
