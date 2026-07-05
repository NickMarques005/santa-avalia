import { IconType } from "react-icons";
import { DefaultStatVariant } from "../DefaultStatCard/types";

export interface CompactDefaultStatCardProps {
  title: string;
  totalCount: number;
  completedLabel?: string;
  trend?: string;
  icon: IconType;
  variant: DefaultStatVariant;
  to?: string;
}
