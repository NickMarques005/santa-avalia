import { ReactNode } from "react";

export interface SettingsMainContainerProps {
  title?: string;
  description?: string;
  // Ações no canto direito do cabeçalho (ex: botão da página).
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}
