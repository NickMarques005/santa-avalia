import { IconType } from "react-icons";

export interface AvailableEventsHeaderProps {
  title?: string;
  subtitle?: string;
  icon?: IconType;
  statLabel?: string;
  statValue?: number | string;
}