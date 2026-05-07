export type PieData = {
  name: string;
  value: number;
};

export interface DefaultPieChartProps {
  title?: string;
  data: PieData[];
  colors: string[];
}
