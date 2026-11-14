import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export interface PresentationGeneralStatCardProps {
  icon: IconType;
  value: ReactNode;
  label: string;
  hint: string;
  action?: { label: string; icon?: IconType; onClick: () => void };
  aside?: ReactNode;
}
