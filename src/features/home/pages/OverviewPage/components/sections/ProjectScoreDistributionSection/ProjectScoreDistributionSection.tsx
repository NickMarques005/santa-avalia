import React from "react";
import {
    BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList,
} from "recharts";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ChartTooltip from "@/shared/components/overlay/tooltip/ChartTooltip/ChartTooltip";
import styles from "./ProjectScoreDistributionSection.module.scss";
import { SCORE_DISTRIBUTION_BAR_COLORS } from "@/features/home/constants/scoreDistributionBarColors";
import { useScoreDistribution } from "./hooks/useScoreDistribution";

const ProjectScoreDistributionCard: React.FC = () => {
    const { points, totalProjects, isLoading } = useScoreDistribution();

    return (
        <HomeCardSection
            header={{
                title: "Desempenho dos Projetos",
                subtitle: `Distribuição por faixa de nota média · ${isLoading ? "—" : totalProjects} projetos`,
            }}
            style={{ flex: "1 1 0%" }}
        >
            <div className={styles.chartWrap}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={points}
                        layout="vertical"
                        margin={{ top: 4, right: 40, left: 8, bottom: 4 }}
                        barSize={22}
                        barCategoryGap="30%"
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />

                        {/* Eixo Y exibe as faixas de nota */}
                        <YAxis
                            type="category"
                            dataKey="range"
                            tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 500 }}
                            axisLine={false}
                            tickLine={false}
                            width={42}
                        />

                        {/* Eixo X exibe a contagem de projetos */}
                        <XAxis
                            type="number"
                            allowDecimals={false}
                            tick={{ fontSize: 11, fill: "#9ca3af" }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <Tooltip
                            content={
                                <ChartTooltip
                                    formatEntry={(p) => ({
                                        label: "projetos",
                                        value: p.value,
                                        color: SCORE_DISTRIBUTION_BAR_COLORS[
                                            points.findIndex((b) => b.range === p.payload["range"]) % SCORE_DISTRIBUTION_BAR_COLORS.length
                                        ],
                                    })}
                                />
                            }
                            cursor={{ fill: "rgba(185,28,28,0.04)" }}
                        />

                        <Bar dataKey="projectCount" radius={[0, 11, 11, 0]}>
                            {points.map((_, i) => (
                                <Cell key={i} fill={SCORE_DISTRIBUTION_BAR_COLORS[i % SCORE_DISTRIBUTION_BAR_COLORS.length]} />
                            ))}
                            {/* Valor exibido à direita de cada barra */}
                            <LabelList
                                dataKey="projectCount"
                                position="right"
                                style={{ fontSize: 12, fontWeight: 700, fill: "#374151" }}
                            />
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </HomeCardSection>
    );
};

export default ProjectScoreDistributionCard;