import { IconType } from "react-icons";

export type DefaultStatVariant = "red" | "wine" | "purple" | "blue" | "orange" | "green";

export interface DefaultStatCardProps {
  title: string;
  totalCount: number;
  completedCount?: number;
  trend?: string;
  icon: IconType;
  variant: DefaultStatVariant;
  onViewMore?: () => void;
}