import { IconType } from "react-icons";

export type DefaultStatVariant =
  | "red"
  | "wine"
  | "purple"
  | "blue"
  | "orange"
  | "green"
  | "teal";

export interface DefaultStatCardProps {
  title: string;
  totalCount: number;
  completedCount?: number;
  completedLabel?: string;
  trend?: string;
  icon: IconType;
  variant: DefaultStatVariant;
  to?: string;
}
