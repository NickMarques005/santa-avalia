export interface DashboardCardStatProps {
  title: string;
  value: string | number;
  note?: string;
  icon?: string;
  variant?: DashboardCardStatVariant;
}

export type DashboardCardStatVariant = "red" | "wine" | "purple";
