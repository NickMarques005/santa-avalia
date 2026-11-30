import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import { FaCaretDown, FaCaretUp } from "react-icons/fa6";
import {
  LuChartColumn,
  LuCircleGauge,
  LuFileCheck,
  LuTriangleAlert,
} from "react-icons/lu";
import Sparkline from "@/shared/components/display/chart/Sparkline";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import type { FormsOverview } from "@/features/form/types/form.item.types";
import styles from "./FormsKpiCards.module.scss";

interface FormsKpiCardsProps {
  overview: FormsOverview;
  isLoading?: boolean;
}

type Tone = "red" | "amber" | "green";

interface KpiShellProps {
  icon: IconType;
  tone: Tone;
  title: string;
  value: React.ReactNode;
  caption?: React.ReactNode;
  footer?: React.ReactNode;
  visual?: React.ReactNode;
  highlighted?: boolean;
}

const KpiShell: React.FC<KpiShellProps> = ({
  icon: Icon,
  tone,
  title,
  value,
  caption,
  footer,
  visual,
  highlighted,
}) => (
  <article className={clsx(styles.card, visual && styles.hasVisual, highlighted && styles.highlighted)}>
    <header className={styles.head}>
      <span
        className={clsx(styles.icon, styles[`tone_${tone}`])}
        aria-hidden="true"
      >
        <Icon />
      </span>
      <h3 className={styles.title}>{title}</h3>
    </header>
    <div className={styles.valueRow}>
      <span className={styles.value}>{value}</span>
      {caption && <span className={styles.caption}>{caption}</span>}
    </div>
    {visual && <div className={styles.visual}>{visual}</div>}
    {footer && <div className={styles.footer}>{footer}</div>}
  </article>
);

// ▲/▼ + valor; `diff` 0 vira texto neutro. Verde sobe, vermelho desce.
const Delta: React.FC<{ diff: number; unit?: string; label: string }> = ({
  diff,
  unit = "",
  label,
}) => {
  if (diff === 0)
    return <span className={styles.neutral}>Estável {label}</span>;
  const Arrow = diff > 0 ? FaCaretUp : FaCaretDown;
  return (
    <span className={diff > 0 ? styles.up : styles.down}>
      <Arrow aria-hidden="true" /> {Math.abs(diff)}
      {unit} {label}
    </span>
  );
};

const RING_RADIUS = 15.9155; // circunferência = 100 → dasharray em %
const RateRing: React.FC<{ percent: number | null }> = ({ percent }) => (
  <svg viewBox="0 0 36 36" className={styles.ring} aria-hidden="true">
    <circle className={styles.ringTrack} cx="18" cy="18" r={RING_RADIUS} />
    <circle
      className={styles.ringValue}
      cx="18"
      cy="18"
      r={RING_RADIUS}
      strokeDasharray={`${percent ?? 0} 100`}
      transform="rotate(-90 18 18)"
    />
  </svg>
);

const FormsKpiCards: React.FC<FormsKpiCardsProps> = ({
  overview,
  isLoading,
}) => {
  const { forms, responses, responseRate, attention } = overview;
  // `daily` termina hoje: o índice i é o dia (hoje - (n - 1 - i)).
  const sparkPoints = responses.daily.map((value, index) => {
    const day = new Date();
    day.setDate(day.getDate() - (responses.daily.length - 1 - index));
    return { at: day.toISOString(), value };
  });
  const hasAttention = attention.total > 0;

  return (
    <div className={styles.root}>
      <div
        className={clsx(styles.grid, isLoading && styles.loading)}
        aria-busy={isLoading}
      >
        <KpiShell
          icon={LuFileCheck}
          tone="red"
          title="Formulários ativos"
          value={forms.published}
          caption={`de ${forms.total} na minha biblioteca`}
          footer={
            forms.publishedThisWeek > 0 ? (
              <span className={styles.up}>
                <FaCaretUp aria-hidden="true" /> +{forms.publishedThisWeek} esta
                semana
              </span>
            ) : (
              <span className={styles.neutral}>Nenhum novo esta semana</span>
            )
          }
        />

        <KpiShell
          icon={LuChartColumn}
          tone="red"
          title="Respostas recebidas"
          value={responses.total}
          visual={
            <Sparkline
              data={sparkPoints}
              color="#b91c1c"
              height="100%"
              formatValue={(count) => `${count} ${count === 1 ? "resposta" : "respostas"}`}
              formatLabel={formatDateCompactLabel}
            />
          }
          footer={
            <Delta
              diff={responses.currentPeriod - responses.previousPeriod}
              label={`vs. ${responses.periodDays} dias anteriores`}
            />
          }
        />

        <KpiShell
          icon={LuCircleGauge}
          tone="red"
          title="Taxa de resposta"
          value={
            responseRate.percent === null ? "—" : `${responseRate.percent}%`
          }
          visual={<RateRing percent={responseRate.percent} />}
          footer={
            responseRate.deltaPoints === null ? (
              <span className={styles.neutral}>Sem comparativo</span>
            ) : (
              <Delta
                diff={responseRate.deltaPoints}
                unit=" p.p."
                label="no período"
              />
            )
          }
        />

        <KpiShell
          icon={LuTriangleAlert}
          tone={hasAttention ? "amber" : "green"}
          title="Precisam de atenção"
          value={attention.total}
          highlighted={hasAttention}
          footer={
            hasAttention ? (
              <span>
                {attention.withoutResponses} sem respostas{" "}
                <span aria-hidden="true">·</span> {attention.staleDrafts}{" "}
                rascunhos parados
              </span>
            ) : (
              <span className={styles.up}>Tudo em dia</span>
            )
          }
        />
      </div>
    </div>
  );
};

export default FormsKpiCards;
