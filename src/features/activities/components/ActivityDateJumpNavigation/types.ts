import { ActivityPeriodUnit } from "../../constants/activity-period-unit.options";

export type ActivityDateJumpNavigationSize = "xs" | "sm" | "md" | "lg";

export interface ActivityDateJumpNavigationProps {
  periodUnit: ActivityPeriodUnit;
  onPeriodUnitChange: (periodUnit: ActivityPeriodUnit) => void;
  anchorDate: Date;
  onAnchorDateChange: (date: Date) => void;
  isRangeActive: boolean;
  onRangeActiveChange: (active: boolean) => void;
  size?: ActivityDateJumpNavigationSize;
  /** Família de cor dos botões "Hoje"/"Todas" e do seletor de unidade: primary (vermelho) ou admin (azul). */
  scheme?: "primary" | "admin";
  className?: string;
}
