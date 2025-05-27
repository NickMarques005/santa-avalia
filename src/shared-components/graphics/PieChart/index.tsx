import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    Legend,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import styles from "./defaultPieChart.module.css";

type PieData = {
    name: string;
    value: number;
};

type DefaultPieChartProps = {
    title?: string;
    data: PieData[];
    colors: string[];
};

const DefaultPieChart: React.FC<DefaultPieChartProps> = ({
    title, data, colors
}) => {
    return (
        <div className={styles.container}>
            {title && <h3 className={styles.title}>{title}</h3>}
            <ResponsiveContainer width="110%" height="90%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={70}
                        label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                        }
                    >
                        {data.map((_, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={colors[index % colors.length]}
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                        }}
                        cursor={{ fill: "rgba(0,0,0,0.05)" }}
                    />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default DefaultPieChart;
