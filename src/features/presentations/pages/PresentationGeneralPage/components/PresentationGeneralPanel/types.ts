import type { ReactNode } from "react";

export interface PresentationGeneralPanelProps {
  title?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
  children: ReactNode;
}
