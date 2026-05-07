import { IconType } from "react-icons";

export interface StatProfileItemProps {
  icon: IconType;
  label: string;
  value?: number | string;
  className?: string;
}