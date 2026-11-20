import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
  ReferenceLine,
} from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ChartTooltip from "@/shared/components/overlay/tooltip/ChartTooltip/ChartTooltip";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import { LuChartColumn } from "react-icons/lu";
import { MAX_COMPARABLE_EVENTS } from "@/features/events/types/event-average-score.types";
import { useContainerSize } from "@/shared/hooks/ui/useContainerSize";
import AverageLabel from "./components/AverageLabel";
import styles from "./EvaluationAverageScoreSection.module.scss";
import { EvaluationAverageScoreSectionProps } from "./types";
import { getScoreBarColor } from "@/features/home/helpers/getScoreBarColor";
import { toGradientId } from "@/features/home/helpers/gradientIdConvertion";
import { useEventAverageScore } from "./hooks/useEventAverageScore";

const EvaluationAverageScoreSection: React.FC<
  EvaluationAverageScoreSectionProps
> = ({ recentEventIds, availableEvents }) => {
  const { rows, selectedEventIds, setSelectedEventIds, isAtLimit, isLoading } =
    useEventAverageScore({ defaultEventIds: recentEventIds, availableEvents });

  /*
   * barSize responsivo: mede o container e divide pelo número de barras.
   * Limitado entre 20px (mínimo legível) e 60px (máximo visual).
   */
  const { ref: chartRef, width: chartWidth } =
    useContainerSize<HTMLDivElement>();
  const barCount = Math.max(rows.length, 1);
  const barSize = Math.min(
    60,
    Math.max(20, Math.floor((chartWidth / barCount) * 0.4)),
  );
  const barRadius = barSize / 2;

  const globalAverage =
    rows.length > 0
      ? Math.round(
          (rows.reduce((s, r) => s + r.average, 0) / rows.length) * 10,
        ) / 10
      : null;

  return (
    <HomeCardSection
      header={{
        title: "Média dos Projetos por Evento",
        subtitle:
          globalAverage !== null
            ? `Média geral dos selecionados: ${globalAverage}`
            : "Comparativo de desempenho entre eventos",
        actionSlot: (
          <ComboBox
            // Os padrões chegam depois do primeiro render: remonta para o ComboBox pegar a seleção inicial.
            key={recentEventIds.join(",")}
            options={availableEvents}
            initialSelected={selectedEventIds}
            onChange={setSelectedEventIds}
            placeholder="Escolher eventos…"
            icon={LuChartColumn}
            allowMultiple
            selectedDisplay="count"
            showHeader
            title={`Eventos no gráfico (até ${MAX_COMPARABLE_EVENTS})`}
            resourceNameSingular="evento comparado"
            resourceNamePlural="eventos comparados"
            style={{ width: 230, maxWidth: "100%" }}
          />
        ),
      }}
      style={{ flex: "2 1 0%" }}
    >
      <div className={styles.wrapper}>
        {isAtLimit && (
          <span className={styles.limitHint}>
            Máx. {MAX_COMPARABLE_EVENTS} eventos selecionados
          </span>
        )}

        <div className={styles.chartWrap} ref={chartRef}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={rows}
              margin={{ top: 28, right: 8, left: -20, bottom: 0 }}
              barSize={barSize}
              barCategoryGap="35%"
            >
              <defs>
                {rows.map((row) => (
                  <linearGradient
                    key={row.eventId}
                    id={toGradientId(row.eventId)}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={getScoreBarColor(row.average)}
                      stopOpacity={1}
                    />
                    <stop
                      offset="100%"
                      stopColor={getScoreBarColor(row.average)}
                      stopOpacity={0.55}
                    />
                  </linearGradient>
                ))}
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f3f4f6"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[0, 10]}
                ticks={[0, 2, 4, 6, 8, 10]}
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "#9ca3af" }}
                axisLine={false}
                tickLine={false}
              />

              {globalAverage !== null && (
                <ReferenceLine
                  y={globalAverage}
                  stroke="#b91c1c"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                  label={{
                    value: `Média ${globalAverage}`,
                    position: "insideTopRight",
                    fontSize: 10,
                    fill: "#b91c1c",
                    fontWeight: 600,
                  }}
                />
              )}

              <Tooltip
                content={<FloatingChartTooltip content={
                  <ChartTooltip
                    formatEntry={(p) => ({
                      label: `média · ${p.payload["evaluatedProjects"]}/${p.payload["totalProjects"]} projetos`,
                      value: p.value,
                      color: getScoreBarColor(Number(p.value)),
                    })}
                  />
                } />}
                cursor={{ fill: "rgba(185,28,28,0.04)" }}
              />

              <Bar
                dataKey="average"
                radius={[barRadius, barRadius, barRadius, barRadius]}
                isAnimationActive={!isLoading}
              >
                {rows.map((row) => (
                  <Cell
                    key={row.eventId}
                    fill={`url(#${toGradientId(row.eventId)})`}
                  />
                ))}
                <LabelList content={<AverageLabel />} dataKey="average" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </HomeCardSection>
  );
};

export default EvaluationAverageScoreSection;
