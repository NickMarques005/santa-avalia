import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import * as Styled from "./component.styled";
import { DefaultPieChartProps } from "./types";

const DefaultPieChart: React.FC<DefaultPieChartProps> = ({
  title,
  data,
  colors,
}) => {
  return (
    <Styled.Container>
      {title && <Styled.Title>{title}</Styled.Title>}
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
    </Styled.Container>
  );
};

export default DefaultPieChart;
