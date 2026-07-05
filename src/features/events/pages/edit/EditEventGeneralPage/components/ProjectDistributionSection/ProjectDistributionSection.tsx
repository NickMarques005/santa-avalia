import React, { useId } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import {
  FaTriangleExclamation,
  FaUsersViewfinder,
  FaCircleCheck,
} from "react-icons/fa6";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import styles from "./ProjectDistributionSection.module.scss";
import { ProjectDistributionSectionProps } from "./types";
import { ProjectDistributionItem } from "@/shared/types/features/event/event-project.types";

const STATUS_GRADIENTS: Record<string, [string, string]> = {
  evaluated: ["#8b1556", "#ce2b5c"],
  in_evaluation: ["#4f46e5", "#818cf8"],
  pending: ["#64748b", "#94a3b8"],
  cancelled: ["#dc2626", "#f87171"],
};

interface TooltipPayloadItem {
  payload: ProjectDistributionItem;
}

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className={styles.tooltip}>
      <span className={styles.tooltipLabel}>{d.label}</span>
      <span className={styles.tooltipValue}>
        {d.count} projetos ({d.percentage}%)
      </span>
    </div>
  );
};

const getCoverageQuality = (pct: number) => {
  if (pct >= 80)
    return { text: "Ótimo nível de cobertura", cls: styles.qualityGood };
  if (pct >= 60)
    return { text: "Cobertura satisfatória", cls: styles.qualityMedium };
  return { text: "Cobertura insuficiente", cls: styles.qualityBad };
};

// Component

const ProjectDistributionSection: React.FC<ProjectDistributionSectionProps> = ({
  data,
}) => {
  const rawUid = useId();
  // ID seguro para SVG (sem : ou caracteres especiais)
  const uid = `pds${rawUid.replace(/[^a-zA-Z0-9]/g, "")}`;

  const { distribution, evaluatorCoverage } = data;
  const quality = getCoverageQuality(evaluatorCoverage.percentage);
  const barWidth = Math.min(evaluatorCoverage.percentage, 100);

  return (
    <PageSectionCard title="Distribuição de Projetos">
      <div className={styles.inner}>
        <div className={styles.content}>
          {/* Lado esquerdo: donut chart */}
          <div className={styles.chartSide}>
            <div className={styles.chartWrapper}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <defs>
                    {distribution.map((entry, i) => {
                      const [from, to] = STATUS_GRADIENTS[entry.status] ?? [
                        entry.color,
                        entry.color,
                      ];
                      return (
                        <linearGradient
                          key={entry.status}
                          id={`${uid}-${i}`}
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor={from} />
                          <stop offset="100%" stopColor={to} />
                        </linearGradient>
                      );
                    })}
                    <filter id={`${uid}-shadow`}>
                      <feDropShadow
                        dx="0"
                        dy="2"
                        stdDeviation="4"
                        floodOpacity="0.12"
                        floodColor="#000"
                      />
                    </filter>
                  </defs>

                  <Pie
                    data={distribution}
                    cx="50%"
                    cy="50%"
                    innerRadius="52%"
                    outerRadius="78%"
                    paddingAngle={4}
                    dataKey="count"
                    startAngle={90}
                    endAngle={-270}
                    strokeWidth={0}
                    filter={`url(#${uid}-shadow)`}
                  >
                    {distribution.map((entry, i) => (
                      <Cell key={entry.status} fill={`url(#${uid}-${i})`} />
                    ))}
                  </Pie>

                  <Tooltip content={<CustomTooltip />} cursor={false} />
                </PieChart>
              </ResponsiveContainer>

              {/* Texto central do donut */}
              <div className={styles.donutCenter} aria-hidden="true">
                <span className={styles.donutTotal}>{data.total}</span>
                <span className={styles.donutLabel}>projetos</span>
              </div>
            </div>

            {/* Legenda abaixo do gráfico */}
            <div className={styles.legend}>
              {distribution.map((item) => (
                <div key={item.status} className={styles.legendItem}>
                  <span
                    className={styles.legendDot}
                    style={{ background: item.color }}
                  />
                  <span className={styles.legendName}>{item.label}</span>
                  <span className={styles.legendCount}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Divisor */}
          <div className={styles.divider} aria-hidden="true" />

          {/* Lado direito: métricas de cobertura */}
          <div className={styles.metricsSide}>
            {/* Bloco de cobertura */}
            <div className={styles.coverageCard}>
              <div className={styles.coverageHeader}>
                <div className={styles.coverageIcon}>
                  <FaUsersViewfinder size={22} />
                </div>
                <div className={styles.coverageTitleGroup}>
                  <span className={styles.coverageTitle}>
                    Cobertura de Avaliadores
                  </span>
                  <span className={styles.coverageSubtitle}>
                    Projetos com ao menos 1 avaliador atribuído
                  </span>
                </div>
              </div>

              <div className={styles.coverageStat}>
                <span className={styles.coveragePercent}>
                  {evaluatorCoverage.percentage}%
                </span>
                <span className={quality.cls}>{quality.text}</span>
              </div>

              {/* Barra de progresso */}
              <div
                className={styles.coverageBarTrack}
                role="progressbar"
                aria-valuenow={evaluatorCoverage.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={styles.coverageBarFill}
                  style={{ width: `${barWidth}%` }}
                />
              </div>

              <div className={styles.coverageCounts}>
                <div className={styles.coverageCountItem}>
                  <FaCircleCheck size={11} className={styles.countIconOk} />
                  <span>{evaluatorCoverage.assignedProjects} atribuídos</span>
                </div>
                <div className={styles.coverageCountItem}>
                  <span className={styles.countDot} />
                  <span>
                    {evaluatorCoverage.unassignedProjects} sem avaliador
                  </span>
                </div>
              </div>
            </div>

            {/* Card de atenção — projetos sem avaliador */}
            {evaluatorCoverage.unassignedProjects > 0 && (
              <div className={styles.warningCard}>
                <div className={styles.warningIconWrapper}>
                  <FaTriangleExclamation size={14} />
                </div>
                <div className={styles.warningBody}>
                  <span className={styles.warningTitle}>
                    Projetos sem avaliador
                  </span>
                  <span className={styles.warningCount}>
                    {evaluatorCoverage.unassignedProjects} de{" "}
                    {evaluatorCoverage.totalProjects} projetos
                  </span>
                  <p className={styles.warningDesc}>
                    Estes projetos não terão avaliações registradas se nenhum
                    avaliador for atribuído antes do evento.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageSectionCard>
  );
};

export default ProjectDistributionSection;
