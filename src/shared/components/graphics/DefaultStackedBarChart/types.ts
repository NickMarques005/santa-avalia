export type BarData = {
  name: string;
  [key: string]: number | string;
};

export type BarConfig = {
  dataKey: string;
  label: string;
  gradientColors: [string, string];
};

export interface DefaultStackedBarChartProps {
  title?: string;
  data: BarData[];
  bars: BarConfig[];
  xAxisDataKey: string;
}