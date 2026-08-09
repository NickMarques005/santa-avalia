export interface MyActivityStatCardProps {
  title: string;
  value: string | number;
  sublabel?: string;
  trend?: number; // percentual — positivo ou negativo; omitir quando não houver dado comparável
  hero?: boolean;
}