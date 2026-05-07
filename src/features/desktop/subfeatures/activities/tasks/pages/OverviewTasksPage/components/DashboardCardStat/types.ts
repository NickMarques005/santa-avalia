import { IconType } from "react-icons";

export interface DashboardCardStatProps {
  title: string;
  value: string | number;
  note?: string;
  icon?: IconType;
  variant?: DashboardCardStatVariant;
}
export type DashboardCardStatVariant = "red" | "wine" | "purple";