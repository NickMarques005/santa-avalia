import React, { useId } from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import {
  LuCheck,
  LuCheckCheck,
  LuCircleAlert,
  LuCircleDashed,
  LuFolder,
  LuStar,
  LuUsers,
} from "react-icons/lu";
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import ChartPointTooltip from "@/shared/components/overlay/tooltip/ChartPointTooltip";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import type {
  PostEventEvaluatorProgress,
  PostEventOverview,
} from "@/features/events/types/event.postEvent.types";
import {
  formatScore,
  GLASS_AVATAR_PROPS,
  percentOf,
  postEventDoneShare,
  type PostEventTone,
} from "../../helpers/postEventDisplay.helper";
import PostEventPill from "../PostEventPill";
import styles from "./PostEventKpiGrid.module.scss";

interface PostEventKpiGridProps {
  event: EventLiveData;
  overview: PostEventOverview | null;
}

// Grid dedicado: os stat cards compartilhados não têm slot pra barra, avatares ou gráfico.
type KpiVisual =
  | { kind: "ring"; pct: number }
  | { kind: "avatars"; people: PostEventEvaluatorProgress[]; total: number }
  | { kind: "chart"; distribution: number[]; maxScore: number };

interface Kpi {
  key: string;
  icon: IconType;
  label: string;
  value: string;
  unit?: string;
  pct?: number;
  visual?: KpiVisual;
  hint: string;
}

const MAX_AVATARS = 3;

const pctTone = (pct: number): PostEventTone =>
  pct === 100 ? "success" : pct >= 60 ? "warning" : "danger";

const buildKpis = (
  { dashboard, projectCount }: EventLiveData,
  overview: PostEventOverview | null,
): Kpi[] => {
  const notCovered = projectCount - dashboard.evaluatedProjectCount;
  const engagement = overview?.engagement ?? null;
  const result = overview?.result ?? null;
  const { done, pct: evaluationsPct } = postEventDoneShare(dashboard);
  const projectsPct = percentOf(dashboard.evaluatedProjectCount, projectCount);

  return [
    {
      key: "evaluations",
      icon: LuCheck,
      label: "Avaliações realizadas",
      value: String(done),
      unit: `/ ${dashboard.totalScheduledEvaluations}`,
      pct: dashboard.totalScheduledEvaluations > 0 ? evaluationsPct : undefined,
      visual: { kind: "ring", pct: evaluationsPct },
      hint:
        dashboard.totalScheduledEvaluations > 0 && evaluationsPct === 100
          ? dashboard.noShowCount > 0
            ? `Todas realizadas; ${dashboard.noShowCount} sem nota (grupo não compareceu).`
            : "Todas as avaliações foram concluídas."
          : `${evaluationsPct}% das avaliações previstas.`,
    },
    {
      key: "projects",
      icon: LuFolder,
      label: "Projetos totalmente avaliados",
      value: String(dashboard.evaluatedProjectCount),
      unit: `/ ${projectCount}`,
      pct: projectCount > 0 ? projectsPct : undefined,
      visual: { kind: "ring", pct: projectsPct },
      hint:
        notCovered > 0
          ? `${notCovered} ${notCovered === 1 ? "projeto sem cobertura completa" : "projetos sem cobertura completa"}.`
          : "Todos os projetos com cobertura completa.",
    },
    engagement
      ? {
          key: "evaluators",
          icon: LuUsers,
          label: "Avaliadores ativos",
          value: String(engagement.active),
          unit: `/ ${engagement.total}`,
          pct:
            engagement.total > 0
              ? percentOf(engagement.active, engagement.total)
              : undefined,
          visual: {
            kind: "avatars",
            people: (engagement.evaluators ?? []).filter(
              (item) => item.completed > 0,
            ),
            total: engagement.active,
          },
          hint: "Com ao menos uma avaliação concluída.",
        }
      : {
          key: "evaluators",
          icon: LuUsers,
          label: "Avaliadores envolvidos",
          value: String(dashboard.evaluatorCount),
          hint: "Com ao menos uma avaliação no evento.",
        },
    {
      key: "average",
      icon: LuStar,
      label: "Nota média do evento",
      value: result?.average != null ? formatScore(result.average) : "—",
      unit:
        result?.average != null
          ? `/ ${formatScore(result.maxScore)}`
          : undefined,
      visual: result?.distribution?.length
        ? { kind: "chart", distribution: result.distribution, maxScore: result.maxScore }
        : undefined,
      hint: !result
        ? "Carregando…"
        : result.visibility === "hidden"
          ? "Será exibida após a divulgação."
          : result.average == null
            ? "Nenhum projeto recebeu nota."
            : `Distribuição das notas de ${result.gradedCount} de ${result.totalProjects} projetos.`,
    },
  ];
};

// Curva da distribuição das notas (faixas de 0 à nota máxima) — sem eixos, só a forma.
const ScoreDistributionChart: React.FC<{ distribution: number[]; maxScore: number }> = ({
  distribution,
  maxScore,
}) => {
  const gradientId = useId();
  // Suaviza as faixas (média com as vizinhas): com poucos projetos o histograma bruto vira picos
  const bandSize = maxScore / distribution.length;
  const data = distribution.map((count, index) => ({
    index,
    raw: count,
    count:
      (distribution[index - 1] ?? 0) * 0.25 +
      count * 0.5 +
      (distribution[index + 1] ?? 0) * 0.25,
  }));

  return (
    <div
      className={styles.chart}
      role="img"
      aria-label="Distribuição das notas dos projetos, da menor para a maior"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 4, right: 2, bottom: 0, left: 2 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e11d48" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#e11d48" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            cursor={{ stroke: "#e11d48", strokeOpacity: 0.3 }}
            content={<FloatingChartTooltip content={({ active, payload }) => {
              const point = payload?.[0]?.payload as (typeof data)[number] | undefined;
              if (!active || !point) return null;
              // Mostra a contagem real da faixa, não o valor suavizado da curva.
              return (
                <ChartPointTooltip
                  value={`${point.raw} ${point.raw === 1 ? "projeto" : "projetos"}`}
                  label={`Notas de ${formatScore(point.index * bandSize)} a ${formatScore((point.index + 1) * bandSize)}`}
                />
              );
            }} />}
          />
          <Area
            type="basis"
            dataKey="count"
            stroke="#e11d48"
            strokeWidth={2.25}
            fill={`url(#${gradientId})`}
            dot={false}
            isAnimationActive
            animationDuration={700}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// Ícone no centro do anel conforme o estado: completo, em parte, nada feito. O evento já terminou, então
// "em parte" é incompleto de vez (alerta), não "em andamento".
type RingState = "done" | "partial" | "none";
const ringStateOf = (pct: number): RingState =>
  pct >= 100 ? "done" : pct > 0 ? "partial" : "none";
const RING_STATE_ICON: Record<RingState, IconType> = {
  done: LuCheckCheck,
  partial: LuCircleAlert,
  none: LuCircleDashed,
};

const RING_RADIUS = 15.9155; // circunferência = 100 → dasharray direto em %

const KpiVisualSlot: React.FC<{ visual: KpiVisual }> = ({ visual }) => {
  if (visual.kind === "ring") {
    const state = ringStateOf(visual.pct);
    const StateIcon = RING_STATE_ICON[state];
    return (
      <span
        className={clsx(styles.ringWrap, styles[`ring_${state}`])}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className={styles.ring}>
          <circle
            className={styles.ringTrack}
            cx="18"
            cy="18"
            r={RING_RADIUS}
          />
          <circle
            className={styles.ringValue}
            cx="18"
            cy="18"
            r={RING_RADIUS}
            strokeDasharray={`${visual.pct} 100`}
            transform="rotate(-90 18 18)"
          />
        </svg>
        <StateIcon className={styles.ringIcon} />
      </span>
    );
  }
  if (visual.kind === "chart")
    return <ScoreDistributionChart distribution={visual.distribution} maxScore={visual.maxScore} />;

  const shown = visual.people.slice(0, MAX_AVATARS);
  const rest = visual.total - shown.length;
  if (shown.length === 0) return null;
  return (
    <span className={styles.avatars}>
      {shown.map((person) => (
        <span key={person.key} className={styles.avatar} title={person.name}>
          <ProfileAvatar
            avatarImage={person.avatarUrl ?? undefined}
            size="100%"
            {...GLASS_AVATAR_PROPS}
          />
        </span>
      ))}
      {rest > 0 && <span className={styles.more}>+{rest}</span>}
    </span>
  );
};

const PostEventKpiGrid: React.FC<PostEventKpiGridProps> = ({
  event,
  overview,
}) => (
  <div className={styles.root}>
    <div className={styles.grid}>
      {buildKpis(event, overview).map((kpi) => (
        <article key={kpi.key} className={styles.card}>
          <header className={styles.head}>
            <span className={styles.icon} aria-hidden="true">
              <kpi.icon />
            </span>
            <h3 className={styles.label}>{kpi.label}</h3>
            {kpi.pct != null && (
              <span className={styles.pill}>
                <PostEventPill label={`${kpi.pct}%`} tone={pctTone(kpi.pct)} />
              </span>
            )}
          </header>
          <p className={styles.value}>
            {kpi.value}
            {kpi.unit && <small>{kpi.unit}</small>}
          </p>
          {kpi.visual && (
            <div
              className={clsx(
                styles.visual,
                styles[`visual_${kpi.visual.kind}`],
              )}
            >
              <KpiVisualSlot visual={kpi.visual} />
            </div>
          )}
          <p className={styles.hint}>{kpi.hint}</p>
        </article>
      ))}
    </div>
  </div>
);

export default PostEventKpiGrid;
