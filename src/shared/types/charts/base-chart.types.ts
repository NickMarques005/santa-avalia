export interface ChartSegment {
    label: string;
    value: number;
    color: string;
    textColor?: string;
}

export interface DonutChartProps {
    segments: ChartSegment[];
    total: number;
    centerLabel: string;
    centerSub: string;
    size?: number;
    innerRadius?: number;
    outerRadius?: number;
}