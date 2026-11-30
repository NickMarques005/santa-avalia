import type { IconType } from "react-icons";
export interface ActionToolbarItemProps {
  icon: IconType;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  title?: string;
}