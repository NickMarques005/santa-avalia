import React from "react";
import { LuEye, LuTriangleAlert, LuUsers } from "react-icons/lu";
import styles from "./LiveEvaluationBannerCard.module.scss";
import BannerIllustration from "./BannerIllustration";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import CircularProgressChart from "@/shared/components/display/chart/CircularProgressChart";
import useNow from "@/shared/hooks/time/now/useNow";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import {
  formatEndsIn,
  formatStartsIn,
} from "@/features/evaluations/helpers/evaluationLiveBanner.helpers";
import type {
  EvaluationOverviewBannerItem,
  OverviewBannerPhase,
} from "@/features/evaluations/types/evaluation.overview.types";
import { formatCount } from "@/shared/utils/string/pluralize";

interface LiveEvaluationBannerCardProps {
  item: EvaluationOverviewBannerItem;
  // O usuário tem avaliações abertas neste evento (o "Ver pendentes" filtra a lista dele).
  canViewPending: boolean;
  onViewPending: (item: EvaluationOverviewBannerItem) => void;
  onViewEvent: (item: EvaluationOverviewBannerItem) => void;
}

// Diâmetro/espessura do anel por faixa de tela (o chart recebe px, então não dá para escalar só no CSS).
const RING = {
  default: [100, 9],
  tabletSmall: [76, 7],
  mobileLarge: [66, 6],
} as const;

const PHASE_LABEL: Record<OverviewBannerPhase, string> = {
  in_progress: "Em andamento",
  upcoming: "Agendado",
  ended: "Encerrado",
};

const SEGMENTS = [
  { key: "completed", label: "Concluídas", className: styles.segCompleted },
  { key: "inProgress", label: "Em andamento", className: styles.segInProgress },
  {
    key: "notStarted",
    label: "Não iniciadas",
    className: styles.segNotStarted,
  },
  { key: "closedWithoutGrade", label: "Sem nota", className: styles.segClosed },
] as const;

const buildTitle = (item: EvaluationOverviewBannerItem): string => {
  if (item.total === 0) return "Nenhuma avaliação neste evento";
  if (item.phase === "upcoming")
    return formatCount(item.total, "avaliação programada", "avaliações programadas");
  if (item.pendingCount === 0) return "Todas as avaliações concluídas";
  if (item.phase === "ended") return "Avaliações encerradas";
  return formatCount(
    item.pendingCount,
    "avaliação pendente",
    "avaliações pendentes",
  );
};

const LiveEvaluationBannerCard: React.FC<LiveEvaluationBannerCardProps> = ({
  item,
  canViewPending,
  onViewPending,
  onViewEvent,
}) => {
  const now = useNow();
  const isTabletSmallDown = useBreakpointDown("tabletSmall");
  const isMobileLargeDown = useBreakpointDown("mobileLarge");
  const [ringSize, ringThickness] = isMobileLargeDown
    ? RING.mobileLarge
    : isTabletSmallDown
      ? RING.tabletSmall
      : RING.default;
  const buttonSize = isMobileLargeDown ? "sm" : "md";
  const timeText =
    item.phase === "upcoming"
      ? formatStartsIn(item.startsAt, now)
      : item.phase === "in_progress"
        ? formatEndsIn(item.endsAt, now)
        : null;
  const hasEvaluations = item.total > 0;
  // Mesma regra do live: não compareceu/não avaliado é finalizada sem nota e conta no progresso.
  const withoutGrade = item.segments.closedWithoutGrade;
  const resolvedCount = item.completedCount + withoutGrade;

  return (
    <div className={`${styles.card} ${hasEvaluations ? "" : styles.noRing}`}>
      <div className={styles.art}>
        <BannerIllustration className={styles.illustration} />
        {item.imageUrl && (
          <img src={item.imageUrl} alt="" className={styles.photo} />
        )}
      </div>

      <div className={styles.main}>
        <CustomBadge
          label={item.name}
          size="md"
          tooltipOnTruncate
          color="#9f0f2a"
          bgColor="rgba(200, 16, 46, 0.1)"
          className={styles.eyebrow}
        />
        <h2 className={styles.title}>{buildTitle(item)}</h2>

        {hasEvaluations && (
          <>
            <div
              className={styles.bar}
              role="img"
              aria-label={`${resolvedCount} de ${item.total} avaliações finalizadas`}
            >
              {SEGMENTS.map(({ key, label, className }) => {
                const count = item.segments[key];
                return count > 0 ? (
                  <span
                    key={key}
                    className={className}
                    style={{ flexGrow: count }}
                    title={`${label}: ${count}`}
                  />
                ) : null;
              })}
            </div>
            <span className={styles.subtitle}>
              {resolvedCount} de {item.total} finalizadas
              {withoutGrade > 0 && ` · ${withoutGrade} sem nota`}
            </span>
          </>
        )}

        <div className={styles.chips}>
          {item.atRiskCount > 0 && (
            <span className={styles.chipRisk}>
              <LuTriangleAlert size={14} aria-hidden="true" />
              {item.atRiskCount} em risco
            </span>
          )}
          {item.activeEvaluatorsCount !== null && item.phase !== "ended" && (
            <span className={styles.chip}>
              <LuUsers size={14} aria-hidden="true" />
              {formatCount(
                item.activeEvaluatorsCount,
                "avaliador ativo",
                "avaliadores ativos",
              )}
            </span>
          )}
        </div>

        <div className={styles.meta}>
          <span className={`${styles.phase} ${styles[`phase_${item.phase}`]}`}>
            {PHASE_LABEL[item.phase]}
          </span>
          {timeText && <span>{timeText}</span>}
        </div>
      </div>

      <div className={styles.side}>
        {hasEvaluations && (
          <CircularProgressChart
            value={item.progressPct}
            size={ringSize}
            thickness={ringThickness}
            color="#c8102e"
            trackColor="#f6dce0"
            className={styles.ring}
          >
            <span className={styles.ringValue}>{item.progressPct}%</span>
            <span className={styles.ringLabel}>concluído</span>
          </CircularProgressChart>
        )}

        <div className={styles.actions}>
          {canViewPending && item.phase === "in_progress" && (
            <Button size={buttonSize} onClick={() => onViewPending(item)}>
              Ver pendentes
            </Button>
          )}
          <Button
            size={buttonSize}
            variant="outline"
            leftIcon={LuEye}
            onClick={() => onViewEvent(item)}
          >
            Ver evento
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LiveEvaluationBannerCard;
