import React from "react";
import { LuFileText, LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import styles from "./FormsActivitySection.module.scss";
import { useFormsActivityBehavior } from "../../../hooks/useFormsActivityBehavior";

const SparkTooltip: React.FC<{
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.sparkTooltip}>
      <span className={styles.sparkTooltipLabel}>{label}</span>
      <span className={styles.sparkTooltipValue}>{payload[0].value} resp.</span>
    </div>
  );
};

const FormsActivitySection: React.FC = () => {
  const { data, isLoading } = useFormsActivityBehavior();

  const trendPct = React.useMemo(() => {
    if (!data) return 0;
    const half = Math.floor(data.sparkData.length / 2);
    const prev = data.sparkData
      .slice(0, half)
      .reduce((s, d) => s + d.responses, 0);
    const curr = data.sparkData
      .slice(half)
      .reduce((s, d) => s + d.responses, 0);
    if (prev === 0) return 0;
    return Math.round(((curr - prev) / prev) * 100);
  }, [data]);

  const isUp = trendPct >= 0;
  const TrendIcon = isUp ? LuTrendingUp : LuTrendingDown;

  return (
    <div className={styles.card}>
      {/* ── Header ── */}
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <LuFileText size={20} />
        </div>
        <div className={styles.headerText}>
          <h3 className={styles.title}>Atividade de Formulários</h3>
          <p className={styles.subtitle}>Respostas em eventos ativos</p>
        </div>
      </div>

      {/* ── Stats + spark ── */}
      <div className={styles.body}>
        {/* Left: stats */}
        <div className={styles.stats}>
          <div className={styles.mainStat}>
            <span className={styles.mainValue}>
              {isLoading ? "—" : data?.totalResponses}
            </span>
            <span className={styles.mainLabel}>respostas submetidas</span>
          </div>

          <div className={styles.subStats}>
            <div className={styles.subStat}>
              <span className={styles.subValue}>
                {isLoading ? "—" : `${data?.responseRate}%`}
              </span>
              <span className={styles.subLabel}>taxa de resposta</span>
            </div>

            <div className={styles.subStatDivider} />

            <div className={styles.subStat}>
              <span className={styles.subValue}>
                {isLoading ? "—" : data?.activeEventForms}
              </span>
              <span className={styles.subLabel}>formulários ativos</span>
            </div>
          </div>

          {/* Trend badge */}
          {!isLoading && (
            <div
              className={`${styles.trendBadge} ${isUp ? styles.trendUp : styles.trendDown}`}
            >
              <TrendIcon size={11} />
              <span>
                {isUp ? "+" : ""}
                {trendPct}% esta semana
              </span>
            </div>
          )}
        </div>

        {/* Right: spark line */}
        <div className={styles.sparkWrap}>
          {!isLoading && data && (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data.sparkData}
                margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="formsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop
                      offset="100%"
                      stopColor="#6366f1"
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <Tooltip content={<FloatingChartTooltip content={<SparkTooltip />} />} />
                <Area
                  type="monotone"
                  dataKey="responses"
                  stroke="#818cf8"
                  strokeWidth={2}
                  fill="url(#formsGrad)"
                  dot={false}
                  activeDot={{ r: 3, fill: "#fff", stroke: "#818cf8", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* ── Footer note ── */}
      {!isLoading && data && data.activeIndividualForms > 0 && (
        <div className={styles.footer}>
          <span>
            +{data.activeIndividualForms} formulários em apresentações ativas
          </span>
        </div>
      )}
    </div>
  );
};

export default FormsActivitySection;