import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import styles from "./stackedBarChart.module.css";

type BarData = {
    name: string;
    [key: string]: number | string;
};

export type BarConfig = {
    dataKey: string;
    label: string;
    gradientColors: [string, string];
};

type StackedBarChartProps = {
    title?: string;
    data: BarData[];
    bars: BarConfig[];
    xAxisDataKey: string;
};

const StackedBarChart: React.FC<StackedBarChartProps> = ({
    title,
    data,
    bars,
    xAxisDataKey,
}) => {
    return (
        <div className={styles.container}>
            {title && <h3 className={styles.title}>{title}</h3>}
            <ResponsiveContainer width="100%" height="90%">
                <BarChart
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
                >
                    <defs>
                        {bars.map((bar) => (
                            <linearGradient
                                key={bar.dataKey}
                                id={`gradient-${bar.dataKey}`}
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor={bar.gradientColors[0]}
                                    stopOpacity={1}
                                />
                                <stop
                                    offset="100%"
                                    stopColor={bar.gradientColors[1]}
                                    stopOpacity={1}
                                />
                            </linearGradient>
                        ))}
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                        dataKey={xAxisDataKey}
                        stroke="#6b7280"
                        tick={{ fontSize: 12 }}
                    />
                    <YAxis
                        allowDecimals={false}
                        stroke="#6b7280"
                        tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                        }}
                        cursor={{ fill: "rgba(0,0,0,0.05)" }}
                    />
                    <Legend />
                    {bars.map((bar) => (
                        <Bar
                            key={bar.dataKey}
                            dataKey={bar.dataKey}
                            name={bar.label}
                            stackId="a"
                            fill={`url(#gradient-${bar.dataKey})`}
                            radius={[4, 4, 0, 0]}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StackedBarChart;
