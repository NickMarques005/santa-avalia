import { IconType } from "react-icons";

export type SecondaryGridStatCardVariant = "default" | "hero" | "outline";

export type SecondaryGridStatCardTrend = "up" | "down";

export interface SecondaryGridStatCardProps {
  title: string;
  value: string | number;
  sublabel?: string;
  icon?: IconType;
  trend?: SecondaryGridStatCardTrend;
  trendLabel?: string;
  variant?: SecondaryGridStatCardVariant;
  tone?: "red" | "amber" | "violet" | "green" | "blue" | "slate";
  onClick?: () => void;
}
