export interface Stat {
  id: string;
  label: string;
  value: string;
  showWarning?: boolean;
}

export interface StatsControlProps {
  stats: Stat[];
  className?: string;
}