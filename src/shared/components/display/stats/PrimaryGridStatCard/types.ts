import type { IconType } from "react-icons";

export type PrimaryGridStatTone =
  | "red"
  | "amber"
  | "violet"
  | "green"
  | "blue"
  | "slate";
export type PrimaryGridStatTheme = "light" | "dark";
export type PrimaryGridStatVariant = "default" | "hero" | "outline" | "glass";
export type PrimaryGridStatLayout = "stacked" | "inline";

export interface PrimaryGridStatTrend {
  direction: "up" | "down";
  tone: "positive" | "negative";
  label: string;
}

export interface PrimaryGridStatHeroColor {
  from: string;
  to: string;
}

export interface PrimaryGridStatCardProps {
  icon?: IconType;
  tone?: PrimaryGridStatTone;
  theme?: PrimaryGridStatTheme;
  variant?: PrimaryGridStatVariant;
  heroColor?: PrimaryGridStatHeroColor;
  layout?: PrimaryGridStatLayout;
  value: React.ReactNode;
  valueLabel?: string;
  title: string;
  description?: string;
  trend?: PrimaryGridStatTrend;
  buttonLabel?: string;
  onButtonClick?: () => void;
  onClick?: () => void;
  /** Troca o valor por um skeleton enquanto o dado não chegou (mantém título/ícone). */
  isLoading?: boolean;
  className?: string;
}
