import React from "react";
import { LuTriangleAlert, LuLayoutTemplate } from "react-icons/lu";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import type { TooltipProps } from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./AdminEventDistributionSection.module.scss";
import { EVENT_DISTRIBUTION_CONFIG } from "../../../constants/adminEventDistribution.contants";
import { AdminEventDistributionData } from "@/shared/types/features/event/event.distribution.types";
import clsx from "clsx";

interface AdminEventDistributionSectionProps {
    data: AdminEventDistributionData;
}

const DonutTooltip: React.FC<TooltipProps<ValueType, NameType>> = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const entry = payload[0];
    const cfg = EVENT_DISTRIBUTION_CONFIG.find((c) => c.label === entry.name);
    return (
        <div className={styles.tooltip}>
            <span className={styles.tooltipDot} style={{ background: cfg?.color ?? entry.payload.fill }} />
            <span className={styles.tooltipName}>{entry.name}</span>
            <span className={styles.tooltipValue}>{entry.value}</span>
        </div>
    );
};

const AdminEventDistributionSection: React.FC<AdminEventDistributionSectionProps> = ({ data }) => {
    const chartData = EVENT_DISTRIBUTION_CONFIG.map((cfg) => ({
        name: cfg.label,
        value: data[cfg.key],
        color: cfg.color,
        key: cfg.key,
    }));

    const activeData = chartData.filter((d) => d.value > 0);
    const total = chartData.reduce((acc, d) => acc + d.value, 0);

    return (
        <DashboardCardSection
            header={{ title: "Distribuição de eventos", subtitle: "Por status atual" }}
            className={styles.card}
        >
            <div className={styles.content}>
                <div className={styles.donutWrapper}>
                    <ResponsiveContainer width={170} height={170}>
                        <PieChart>
                            <Pie
                                data={activeData}
                                cx="50%"
                                cy="50%"
                                innerRadius={52}
                                outerRadius={76}
                                paddingAngle={3}
                                dataKey="value"
                                startAngle={90}
                                endAngle={-270}
                                strokeWidth={0}
                                isAnimationActive
                                animationBegin={0}
                                animationDuration={900}
                                animationEasing="ease-out"
                            >
                                {activeData.map((entry) => (
                                    <Cell
                                        key={entry.key}
                                        fill={entry.color}
                                        stroke="none"
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                content={<DonutTooltip />}
                                cursor={false}
                            />
                        </PieChart>
                    </ResponsiveContainer>

                    <div className={styles.donutCenter}>
                        <span className={styles.donutTotal}>{total}</span>
                        <span className={styles.donutLabel}>eventos</span>
                    </div>
                </div>

                <div className={styles.legendList}>
                    {EVENT_DISTRIBUTION_CONFIG.map((cfg) => {
                        const count = data[cfg.key];
                        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                        const isEmpty = count === 0;

                        return (
                            <div key={cfg.key} className={clsx(styles.legendItem, isEmpty && styles.legendItemEmpty)}>
                                <span className={styles.legendLine} style={{ background: cfg.color }} />
                                <div className={styles.legendBody}>
                                    <span className={styles.legendName} style={{ color: isEmpty ? "#94a3b8" : cfg.color }}>
                                        {cfg.label}
                                    </span>
                                    <div className={styles.legendValueRow}>
                                        <span className={clsx(styles.legendCount, isEmpty && styles.legendCountEmpty)}>
                                            {count}
                                        </span>
                                        <span className={styles.legendPct}>{pct}%</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className={styles.footer}>
                <div className={clsx(styles.footerItem, styles.footerWarnContainer)}>
                    <div className={styles.iconContainer}>
                        <LuTriangleAlert />
                    </div>
                    <div>
                        <span className={styles.footerLabel}>Avaliações pendentes</span>
                        <span className={styles.footerValue} style={{ color: "#dc2626" }}>
                            {data.totalPendingEvaluations}
                        </span>
                    </div>
                </div>

                <div className={styles.footerDivider} />

                <div className={clsx(styles.footerItem, styles.footerActiveContainer)}>
                    <div className={styles.iconContainer}>
                        <LuLayoutTemplate />
                    </div>
                    <div>
                        <span className={styles.footerLabel}>Formulários ativos</span>
                        <span className={styles.footerValue} style={{ color: "#059669" }}>
                            {data.totalActiveForms}
                        </span>
                    </div>
                </div>
            </div>
        </DashboardCardSection>
    );
};

export default AdminEventDistributionSection;