import React, { useMemo } from "react";
import clsx from "clsx";
import {
  TbClipboardList,
  TbClock,
  TbUsers,
} from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import { computeLiveSessionOverview } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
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

  const progressColor = temporalState === "ended" ? "#94a3b8" : "#3d6fcf"; // $live-navy-400

  return (
    <div
      className={clsx(
        styles.card,
        styles[`state-${temporalState}`],
        isCompact && styles.compact,
        isActive && styles.active,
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
      {temporalState === "active" && (
        <span className={styles.liveBadge}>
          <span className={styles.liveDot} aria-hidden="true" />
          Ao vivo
        </span>
      )}

      <div className={styles.header}>
        <span className={styles.headIcon} aria-hidden="true">
          <TbClipboardList size={18} />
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
        <span className={styles.emptyText}>Sem projetos designados</span>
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
          scheme="light"
          maxVisible={3}
          size={24}
          hasLabel={false}
        />
      </div>
    </div>
  );
};

export default LiveSessionCard;
