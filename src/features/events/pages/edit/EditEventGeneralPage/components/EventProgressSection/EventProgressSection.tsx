import React, { useEffect, useRef, useState, useId } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import styles from "./EventProgressSection.module.scss";
import {
  calculateEventProgress,
  getEventProgressStatus,
} from "@/shared/utils/event/eventTask.helpers";
import { EventProgressSectionProps } from "./types";
import {
  FaChartLine,
  FaCircleCheck,
  FaClock,
  FaPenToSquare,
  FaRocket,
  FaSpinner,
} from "react-icons/fa6";

const EventProgressSection: React.FC<EventProgressSectionProps> = ({
  tasks,
}) => {
  const progress = calculateEventProgress(tasks);
  const progressStatus = getEventProgressStatus(0);

  const statusConfig = {
    draft: {
      label: "Rascunho",
      icon: <FaPenToSquare color="currentColor" />,
      color: "#f5510bff",
      gradient: ["#f5700bff", "#fbbf24"],
      lightBg: "rgba(245, 158, 11, 0.08)",
    },
    published: {
      label: "Publicado",
      icon: <FaRocket color="currentColor" />,
      color: "#3b82f6",
      gradient: ["#3b82f6", "#60a5fa"],
      lightBg: "rgba(59, 130, 246, 0.08)",
    },
    in_progress: {
      label: "Em Andamento",
      icon: <FaSpinner color="currentColor" />,
      color: "#8b1556ff",
      gradient: ["rgb(217, 105, 105)", "rgb(186, 59, 139)"],
      lightBg: "rgba(139, 21, 56, 0.08)",
    },
    completed: {
      label: "Concluído",
      icon: <FaCircleCheck color="currentColor" />,
      color: "#22c55e",
      gradient: ["#22c55e", "#4ade80"],
      lightBg: "rgba(34, 197, 94, 0.08)",
    },
  };

  const currentStatus = statusConfig[progressStatus];
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const totalTasks = tasks.length;

  const chartData = [
    {
      name: "Concluído",
      value: progress,
    },
    {
      name: "Pendente",
      value: 100 - progress,
    },
  ];
  const COLORS = [currentStatus.color, "#f3f4f6"];
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [wrapperSize, setWrapperSize] = useState<number>(220);
  const uid = useId();
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = Math.max(120, Math.floor(entries[0].contentRect.width));
      setWrapperSize(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const innerRadius = Math.max(0, Math.floor(wrapperSize * 0.32));
  const outerRadius = Math.max(
    innerRadius + 10,
    Math.floor(wrapperSize * 0.45),
  );

  return (
    <div className={"dashboard-card"}>
      <div className={"dashboard-card-header"}>
        <h3 className={"dashboard-card-title"}>
          <div className={"dashboard-card-icon-wrapper"}>
            <FaChartLine size={18} color="currentColor" />
          </div>
          Progresso do Evento
        </h3>
      </div>

      <div className={"dashboard-card-content"}>
        <div className={styles.progressContent}>
          <div className={styles.circularProgressWrapper}>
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
                      <stop offset="0%" stopColor={currentStatus.gradient[0]} />
                      <stop
                        offset="100%"
                        stopColor={currentStatus.gradient[1]}
                      />
                    </linearGradient>
                    <filter id={`shadow-${uid}`}>
                      <feDropShadow
                        dx="0"
                        dy="6"
                        stdDeviation="8"
                        floodOpacity="0.16"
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
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          index === 0
                            ? `url(#progressGradient-${uid})`
                            : COLORS[1]
                        }
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              <div className={styles.progressLabel}>
                <span className={styles.progressValue}>{progress}%</span>
                <span className={styles.progressText}>Completo</span>
              </div>
            </div>
          </div>

          <div className={styles.statsContainer}>
            <div className={styles.statsTitle}>Tarefas do Evento</div>

            <div className={styles.statsGrid}>
              <div
                className={styles.statCard}
                style={{
                  background: currentStatus.lightBg,
                }}
              >
                <div
                  className={styles.statIcon}
                  style={{
                    background: `linear-gradient(135deg, ${currentStatus.gradient[0]}, ${currentStatus.gradient[1]})`,
                  }}
                >
                  <FaCircleCheck size={18} color="#ffffff" />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Concluídas</span>
                  <span
                    className={styles.statValue}
                    style={{
                      color: currentStatus.color,
                    }}
                  >
                    {completedTasks}
                  </span>
                </div>
              </div>

              <div
                className={styles.statCard}
                style={{
                  background: "rgba(239, 68, 68, 0.08)",
                }}
              >
                <div
                  className={styles.statIcon}
                  style={{
                    background: "linear-gradient(135deg, #ef4444, #f87171)",
                  }}
                >
                  <FaClock size={18} color="#ffffff" />
                </div>
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>Pendentes</span>
                  <span
                    className={styles.statValue}
                    style={{
                      color: "#ef4444",
                    }}
                  >
                    {totalTasks - completedTasks}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventProgressSection;
