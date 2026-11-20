import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import { PieChart, Pie, Cell } from "recharts";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./TaskProgressSection.module.scss";
import { AssignedTaskItemData } from "@/features/tasks/types/task.item.types";
import { LuCircleCheck, LuClock, LuListChecks } from "react-icons/lu";
import clsx from "clsx";

interface TaskProgressSectionProps {
    tasks: AssignedTaskItemData[];
    /** As tarefas são as últimas concluídas (nada pendente no período). */
    allDone?: boolean;
}

// Buraco maior que o rótulo central: o "64% concluído" precisa de folga até o arco.
const OUTER_RATIO   = 0.96;
const INNER_RATIO   = 0.74;
const CORNER        = 16;
const COLOR_PENDING = "#efe0e0";
const MAX_HEIGHT    = 180;  // teto absoluto para o gráfico

const TaskProgressSection: React.FC<TaskProgressSectionProps> = ({ tasks, allDone = false }) => {
    const { done, pending, percent } = useMemo(() => {
        const done    = tasks.filter((t) => t.completed).length;
        const pending = tasks.length - done;
        const percent     = tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0;
        return { done, pending, percent };
    }, [tasks]);

    const data = useMemo(() => {
        if (percent === 0)   return [{ v: 0.001 }, { v: 100 }];
        if (percent === 100) return [{ v: 100 }, { v: 0.001 }];
        return [{ v: percent }, { v: 100 - percent }];
    }, [percent]);

    const contentRef = useRef<HTMLDivElement>(null);
    const summaryRef = useRef<HTMLDivElement>(null);
    const [chartSize, setChartSize] = useState({ width: 0, height: 0 });

    useLayoutEffect(() => {
        const content = contentRef.current;
        const summary = summaryRef.current;
        if (!content || !summary) return;

        const measure = () => {
            const contentH = content.clientHeight;
            const summaryH = summary.offsetHeight;
            // gap entre chart e summary (~0.25rem ≈ 4px) + padding do summary top (0.75rem ≈ 12px)
            const reserved = summaryH + 16;
            const availableH = Math.min(contentH - reserved, MAX_HEIGHT);
            // largura máxima para que o semicírculo caiba: width = height * 2
            const maxW = availableH * 2;
            const actualW = Math.min(content.clientWidth, maxW);
            // altura final é sempre width/2
            const finalH = actualW / 2;

            setChartSize({ width: actualW, height: finalH });
        };

        const ro = new ResizeObserver(measure);
        ro.observe(content);
        ro.observe(summary);
        return () => ro.disconnect();
    }, []);

    const { width, height } = chartSize;
    const radius = height;  // cy="100%" → raio = svgHeight
    const outerR = radius * OUTER_RATIO;
    const innerR = radius * INNER_RATIO;

    return (
        <HomeCardSection
            header={{ title: "Progresso das Tarefas", subtitle: allDone ? "Tudo em dia · nada pendente" : "Checklist do período atual" }}
            className={styles.card}
        >
            <div className={styles.content} ref={contentRef}>
                <div className={styles.chartWrap}>
                    {width > 0 && height > 0 && (
                        <PieChart
                            width={width}
                            height={height}
                            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                        >
                            <defs>
                                <linearGradient id="task-grad" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%"   stopColor="#ef4444" />
                                    <stop offset="100%" stopColor="#7f1d1d" />
                                </linearGradient>
                                <filter id="task-shadow" x="-20%" y="-20%" width="140%" height="140%">
                                    <feDropShadow dx="0" dy="3" stdDeviation="4"
                                        floodColor="#b91c1c" floodOpacity="0.2" />
                                </filter>
                            </defs>
                            <Pie
                                data={data}
                                dataKey="v"
                                cx="50%"
                                cy="100%"
                                startAngle={180}
                                endAngle={0}
                                outerRadius={outerR}
                                innerRadius={innerR}
                                cornerRadius={CORNER}
                                paddingAngle={percent > 0 && percent < 100 ? 3 : 0}
                                strokeWidth={0}
                                isAnimationActive
                                animationBegin={0}
                                animationDuration={900}
                                animationEasing="ease-out"
                            >
                                <Cell fill="url(#task-grad)" filter="url(#task-shadow)" />
                                <Cell fill={COLOR_PENDING} />
                            </Pie>
                        </PieChart>
                    )}
                    <div className={styles.centerLabel}>
                        <span className={styles.percent}>{percent}%</span>
                        <span className={styles.percentLabel}>concluído</span>
                    </div>
                </div>

                <div className={styles.summary} ref={summaryRef}>
                    {[
                        { key: "total", label: "Total", value: tasks.length, Icon: LuListChecks },
                        { key: "done", label: "Feitas", value: done, Icon: LuCircleCheck },
                        { key: "pending", label: "Pendentes", value: pending, Icon: LuClock },
                    ].map(({ key, label, value, Icon }) => (
                        <div key={key} className={clsx(styles.summaryTile, styles[`tone-${key}`])}>
                            <span className={styles.summaryIcon} aria-hidden>
                                <Icon size={14} />
                            </span>
                            <span className={styles.summaryText}>
                                <span className={styles.summaryValue}>{value}</span>
                                <span className={styles.summaryKey}>{label}</span>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </HomeCardSection>
    );
};

export default TaskProgressSection;