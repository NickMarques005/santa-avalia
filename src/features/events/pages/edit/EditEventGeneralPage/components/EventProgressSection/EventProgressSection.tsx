import React, { useEffect, useRef, useState, useId } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { FaCircleCheck } from "react-icons/fa6";
import styles from "./EventProgressSection.module.scss";
import { getEventProgressStatus } from "@/shared/utils/event/eventTask.helpers";
import { EventProgressSectionProps } from "./types";
import type { EventTaskPhase } from "@/shared/types/features/event/event-task.types";
import { EVENT_SETUP_TASKS, PHASE_LABELS } from "@/features/events/constants/eventMainTasks.constants";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";

const STATUS_CONFIG = {
  draft: {
    color: "#f5510b",
    gradient: ["#f5700b", "#fbbf24"] as [string, string],
  },
  published: {
    color: "#3b82f6",
    gradient: ["#3b82f6", "#60a5fa"] as [string, string],
  },
  in_progress: {
    color: "#8b1556",
    gradient: ["rgb(217,105,105)", "rgb(186,59,139)"] as [string, string],
  },
  completed: {
    color: "#22c55e",
    gradient: ["#22c55e", "#4ade80"] as [string, string],
  },
};

const PHASES = [1, 2, 3, 4] as const;

const EventProgressSection: React.FC<EventProgressSectionProps> = ({
  taskStatuses,
}) => {
  // Uma fase está concluída quando TODAS as suas tasks estão marcadas como done
  const completedPhases = PHASES.filter((phase) =>
    EVENT_SETUP_TASKS.filter((t) => t.phase === phase).every(
      (t) => !!taskStatuses[t.key],
    ),
  ).length;

  const progress = Math.round((completedPhases / PHASES.length) * 100);
  const progressStatus = getEventProgressStatus(progress);
  const currentStatus = STATUS_CONFIG[progressStatus];

  const setupTaskStatuses = EVENT_SETUP_TASKS.map((t) => ({
    ...t,
    done: !!taskStatuses[t.key],
  }));

  const chartData = [
    { name: "Concluído", value: progress },
    { name: "Pendente", value: 100 - progress },
  ];

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [wrapperSize, setWrapperSize] = useState<number>(280);
  const uid = useId();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = Math.max(100, Math.floor(entries[0].contentRect.width));
      setWrapperSize(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const innerRadius = Math.max(0, Math.floor(wrapperSize * 0.3));
  const outerRadius = Math.max(
    innerRadius + 10,
    Math.floor(wrapperSize * 0.44),
  );

  return (
    <PageSectionCard
      title="Progresso do Evento"
    >
      {/* container-type aplicado no wrapper interno, não no card */}
      <div className={styles.progressWrapper}>
        <div className={styles.progressContent}>
          {/* ── Gráfico circular ── */}
          <div className={styles.chartSide}>
            <div className={styles.chartRow}>
              <div ref={wrapperRef} className={styles.circularProgress}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <defs>
                      <linearGradient
                        id={`progressGradient-${uid}`}
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor={currentStatus.gradient[0]}
                        />
                        <stop
                          offset="100%"
                          stopColor={currentStatus.gradient[1]}
                        />
                      </linearGradient>
                      <filter id={`shadow-${uid}`}>
                        <feDropShadow
                          dx="0"
                          dy="4"
                          stdDeviation="6"
                          floodOpacity="0.14"
                          floodColor={currentStatus.color}
                        />
                      </filter>
                    </defs>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={innerRadius}
                      outerRadius={outerRadius}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                      strokeWidth={0}
                      filter={`url(#shadow-${uid})`}
                    >
                      {chartData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            index === 0
                              ? `url(#progressGradient-${uid})`
                              : "#f3f4f6"
                          }
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className={styles.progressLabel}>
                  <span className={styles.progressValue}>{progress}%</span>
                  <span className={styles.progressText}>COMPLETO</span>
                </div>
              </div>
            </div>

            <p className={styles.etapasLabel}>
              {completedPhases} de {PHASES.length} etapas concluídas
            </p>
          </div>

          {/* ── Lista de tasks por fase ── */}
          <div className={styles.tasksSide}>
            {PHASES.map((phase) => {
              const phaseTasks = setupTaskStatuses.filter(
                (t) => t.phase === phase,
              );
              const allDone = phaseTasks.every((t) => t.done);
              const anyDone = phaseTasks.some((t) => t.done);

              return (
                <div key={phase} className={styles.phaseGroup}>
                  <div className={styles.phaseHeader}>
                    <span
                      className={styles.phaseDot}
                      style={{
                        background: allDone
                          ? "#22c55e"
                          : anyDone
                            ? currentStatus.color
                            : "#d1d5db",
                      }}
                    />
                    <span className={styles.phaseLabel}>
                      {PHASE_LABELS[phase as EventTaskPhase]}
                    </span>
                    {allDone && (
                      <span className={styles.phaseDoneBadge}>Concluída</span>
                    )}
                  </div>

                  <ul className={styles.taskList} role="list">
                    {phaseTasks.map((task) => (
                      <li key={task.key} className={styles.taskItem}>
                        <FaCircleCheck
                          size={14}
                          className={
                            task.done ? styles.checkDone : styles.checkPending
                          }
                        />
                        <span className={styles.taskLabel}>{task.label}</span>
                        <span
                          className={
                            task.done ? styles.statusDone : styles.statusPending
                          }
                        >
                          {task.done ? "Concluído" : "Pendente"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageSectionCard>
  );
};

export default EventProgressSection;
