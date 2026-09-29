import React, { useMemo } from "react";
import clsx from "clsx";
import {
  TbAlertTriangle,
  TbClipboardList,
  TbClock,
  TbUsers,
} from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import { computeLiveSessionOverview } from "@/features/events/helpers/live/computeLiveSessionOverview";
import { getOccurrenceEvaluators } from "../../helpers/getOccurrenceEvaluators.helper";
import { splitSessionTitle } from "../../helpers/splitSessionTitle.helper";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import styles from "./LiveSessionCard.module.scss";

export type LiveSessionCardVariant = "track" | "compact";

interface LiveSessionCardProps {
  group: OccurrenceEvaluationGroup;
  variant?: LiveSessionCardVariant;
  // Destaque visual (usado pelo LiveSessionPreviewTrigger enquanto o
  // popover/drawer de detalhes está aberto sobre este card).
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

// Card de sessão reutilizado tanto na track principal (variant="track") quanto
// na prévia "Próximas sessões" (variant="compact", só a identificação
// essencial) — é só o "trigger" visual; detalhes (lista de projetos) vivem no
// LiveSessionPreviewTrigger (hover popover / drawer), não aqui dentro. O
// estado visual (ao vivo/futura/encerrada/sem projetos) é sempre derivado do
// mesmo OccurrenceEvaluationGroup que alimenta a aba Avaliações — nunca uma
// cópia própria de regra de negócio.
const LiveSessionCard: React.FC<LiveSessionCardProps> = ({
  group,
  variant = "track",
  isActive = false,
  onClick,
  className,
  style,
}) => {
  const overview = useMemo(() => computeLiveSessionOverview(group), [group]);
  const evaluators = useMemo(() => getOccurrenceEvaluators(group), [group]);
  const { main, sub } = useMemo(
    () => splitSessionTitle(group.occurrence.meta?.title),
    [group],
  );

  const { temporalState, occurrence } = group;
  const isEmpty = overview.totalProjects === 0;
  const hasEvaluations = overview.totalEvaluations > 0;
  const progress = hasEvaluations
    ? (overview.completedEvaluations / overview.totalEvaluations) * 100
    : 0;
  const isCompact = variant === "compact";

  const progressColor = temporalState === "ended" ? "#94a3b8" : "#14b8a6";

  return (
    <div
      className={clsx(
        styles.card,
        styles[`state-${temporalState}`],
        isCompact && styles.compact,
        isActive && styles.active,
        isEmpty && styles.warning,
        className,
      )}
      style={style}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {isEmpty && (
        // Selo de sessão órfã — barra de acento (não um border-left reto, que
        // colidia com o card arredondado) clipada pelo próprio raio do card.
        <span className={styles.warningBarClip} aria-hidden="true">
          <span className={styles.warningBar} />
        </span>
      )}

      {temporalState === "active" && (
        <span className={styles.liveBadge}>
          <span className={styles.liveDot} aria-hidden="true" />
          Ao vivo
        </span>
      )}

      <div className={styles.header}>
        <span
          className={clsx(styles.headIcon, isEmpty && styles.headIconWarning)}
          aria-hidden="true"
        >
          {isEmpty ? (
            <TbAlertTriangle size={18} />
          ) : (
            <TbClipboardList size={18} />
          )}
        </span>
        <div className={styles.titleBlock}>
          <span className={styles.title} title={main}>
            {main}
          </span>
          {sub && (
            <span className={styles.subtitle} title={sub}>
              {sub}
            </span>
          )}
        </div>
      </div>

      <div className={styles.metaRow}>
        <span className={styles.metaItem}>
          <TbClock size={14} />
          {formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)}
        </span>
        <span className={styles.metaItem}>
          <TbUsers size={14} />
          {overview.totalProjects}{" "}
          {overview.totalProjects === 1 ? "projeto" : "projetos"}
        </span>
      </div>

      {isEmpty ? (
        <p className={styles.emptyText}>
          Sessão órfã — sem projetos designados
        </p>
      ) : (
        !isCompact && (
          <div className={styles.progressBlock}>
            <div className={styles.progressRow}>
              <GenericProgressBar
                progress={progress}
                height={6}
                color={progressColor}
                className={styles.progressBar}
              />
              <span className={styles.progressCount}>
                {overview.completedEvaluations}/{overview.totalEvaluations}
              </span>
            </div>
            <span className={styles.progressCaption}>
              {temporalState === "future" ? "Não iniciada" : "avaliados"}
            </span>
          </div>
        )
      )}

      <div className={styles.footer}>
        <AvatarGroup
          members={evaluators.map((e) => ({
            id: e.userId,
            name: e.name,
            avatar: e.avatarUrl ?? undefined,
          }))}
          variant="light"
          maxVisible={3}
          size={24}
          hasLabel={false}
        />
      </div>
    </div>
  );
};

export default LiveSessionCard;
