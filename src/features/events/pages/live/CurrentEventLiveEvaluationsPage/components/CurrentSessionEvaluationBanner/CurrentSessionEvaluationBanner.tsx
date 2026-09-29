import React from "react";
import { TbClock, TbMapPin, TbPresentation, TbUsers } from "react-icons/tb";
import styles from "./CurrentSessionEvaluationBanner.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";

interface CurrentSessionEvaluationBannerProps {
  session: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
  evaluators: FormAssignedEvaluator[];
  isLoading: boolean;
}

const CurrentSessionEvaluationBanner: React.FC<CurrentSessionEvaluationBannerProps> = ({
  session,
  nextOccurrence,
  evaluators,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className={styles.banner} aria-busy="true">
        <div className={styles.skeletonLine} style={{ width: "35%" }} />
        <div className={styles.skeletonLine} style={{ width: "55%" }} />
        <div className={styles.skeletonBar} />
      </div>
    );
  }

  if (!session) {
    const nextTitle = nextOccurrence?.meta?.title;
    return (
      <div className={styles.banner}>
        <div className={styles.wave} aria-hidden="true" />
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>
            <TbPresentation size={26} />
          </span>
          <p className={styles.emptyTitle}>Nenhuma sessão em andamento</p>
          <p className={styles.emptyText}>
            {nextOccurrence
              ? `Próxima sessão${nextTitle ? `: ${nextTitle}` : ""} às ${formatLiveTimeRange(
                  nextOccurrence.startsAt,
                  nextOccurrence.endsAt
                )}.`
              : "Não há mais sessões programadas para hoje."}
          </p>
        </div>
      </div>
    );
  }

  const { occurrence, totalProjects, totalEvaluations, completedEvaluations } = session;
  const meta = occurrence.meta;
  const progress = totalEvaluations > 0 ? (completedEvaluations / totalEvaluations) * 100 : 0;

  return (
    <div className={styles.banner}>
      <div className={styles.wave} aria-hidden="true" />

      <div className={styles.mainCol}>
        <div className={styles.topRow}>
          <span className={styles.liveBadge}>
            <span className={styles.liveDot} aria-hidden="true" />
            AO VIVO
          </span>
          <span className={styles.topLabel}>Avaliações em andamento</span>
        </div>

        <h3 className={styles.sessionTitle}>{meta?.title ?? "Sessão em andamento"}</h3>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <TbClock size={15} />
            {formatLiveTimeRange(occurrence.startsAt, occurrence.endsAt)}
          </span>
          {(meta?.location || meta?.isVirtual) && (
            <span className={styles.metaItem}>
              <TbMapPin size={15} />
              {meta.isVirtual ? "Online" : meta.location}
            </span>
          )}
        </div>

        <div className={styles.progressBlock}>
          <GenericProgressBar progress={progress} height={8} color="#5eead4" animated />
          <span className={styles.progressCaption}>
            {completedEvaluations} de {totalEvaluations} avaliações concluídas
          </span>
        </div>
      </div>

      <div className={styles.sideCard}>
        <div className={styles.sideRow}>
          <span className={styles.sideIcon}>
            <TbUsers size={16} />
          </span>
          <span className={styles.sideLabel}>Projetos nesta sessão</span>
        </div>
        <span className={styles.sideValue}>{totalProjects}</span>

        <div className={styles.sideFooter}>
          <AvatarGroup
            members={evaluators.map((e) => ({ id: e.userId, name: e.name, avatar: e.avatarUrl }))}
            size={30}
            maxVisible={4}
            hasLabel={false}
          />
          <span className={styles.sideFooterLabel}>Avaliadores designados</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentSessionEvaluationBanner;
