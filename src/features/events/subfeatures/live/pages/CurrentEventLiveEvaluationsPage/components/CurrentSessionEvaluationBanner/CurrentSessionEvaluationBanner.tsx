import React from "react";
import { TbCalendarTime, TbClock, TbClockPlay, TbMapPin, TbPresentation, TbUsers } from "react-icons/tb";
import styles from "./CurrentSessionEvaluationBanner.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import useCountdown from "@/shared/hooks/time/countdown/useCountdown";
import {
  formatLiveClockTime,
  formatLiveDuration,
  formatLiveTimeRange,
} from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import type { Occurrence } from "@/shared/types/common/period/period.types";
import type { LiveSessionOverview } from "@/features/events/types/event.live.overview.types";
import type { FormAssignedEvaluator } from "@/shared/types/form/form-assigned-evaluator.types";

interface CurrentSessionEvaluationBannerProps {
  session: LiveSessionOverview | null;
  nextOccurrence: Occurrence | null;
  // Vínculos de horário livre: avaliáveis em qualquer sessão — é o que a sessão sem projetos próprios oferece.
  freeSession: LiveSessionOverview | null;
  evaluators: FormAssignedEvaluator[];
  isLoading: boolean;
}

const CurrentSessionEvaluationBanner: React.FC<CurrentSessionEvaluationBannerProps> = ({
  session,
  nextOccurrence,
  freeSession,
  evaluators,
  isLoading,
}) => {
  // Sessão sem projetos designados (intervalo, abertura, visitação…): o banner acompanha o horário em vez de avaliações.
  const isOpenSlot = !!session && session.totalProjects === 0;
  const countdown = useCountdown(isOpenSlot ? session.occurrence.endsAt : null, 30_000);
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
      <div className={styles.emptyStrip}>
        <TbPresentation size={18} className={styles.emptyStripIcon} aria-hidden="true" />
        <span className={styles.emptyStripTitle}>Nenhuma sessão em andamento</span>
        <span className={styles.emptyStripText}>
          {nextOccurrence
            ? `Próxima${nextTitle ? `: ${nextTitle}` : ""} · ${formatLiveTimeRange(nextOccurrence.startsAt, nextOccurrence.endsAt)}`
            : "Não há mais sessões programadas."}
        </span>
      </div>
    );
  }

  const { occurrence, totalProjects, totalEvaluations, completedEvaluations } = session;
  const meta = occurrence.meta;
  const progress = totalEvaluations > 0 ? (completedEvaluations / totalEvaluations) * 100 : 0;
  const durationMs = Date.parse(occurrence.endsAt) - Date.parse(occurrence.startsAt);
  const timeProgress = durationMs > 0 ? (1 - (countdown.totalMs ?? 0) / durationMs) * 100 : 0;
  const freePending = freeSession ? freeSession.totalEvaluations - freeSession.completedEvaluations : 0;

  return (
    <div className={styles.banner}>
      <div className={styles.wave} aria-hidden="true" />

      <div className={styles.mainCol}>
        <div className={styles.topRow}>
          <span className={styles.liveBadge}>
            <span className={styles.liveDot} aria-hidden="true" />
            AO VIVO
          </span>
          <span className={styles.topLabel}>{isOpenSlot ? "Sessão em andamento" : "Avaliações em andamento"}</span>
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
          <GenericProgressBar progress={isOpenSlot ? timeProgress : progress} height={8} color="#5eead4" animated />
          <span className={styles.progressCaption}>
            {isOpenSlot
              ? `Termina em ${formatLiveDuration(countdown)} · às ${formatLiveClockTime(occurrence.endsAt)}`
              : `${completedEvaluations} de ${totalEvaluations} avaliações concluídas`}
          </span>
        </div>
      </div>

      {isOpenSlot && freePending > 0 && (
        <SideCard
          icon={<TbClockPlay size={16} />}
          label="Em horário livre"
          value={freePending}
          footer={`${freePending === 1 ? "avaliação aberta" : "avaliações abertas"} durante todo o evento`}
        />
      )}
      {isOpenSlot && freePending === 0 && nextOccurrence && (
        <SideCard
          icon={<TbCalendarTime size={16} />}
          label="Próxima sessão"
          value={formatLiveClockTime(nextOccurrence.startsAt)}
          footer={nextOccurrence.meta?.title ?? formatLiveTimeRange(nextOccurrence.startsAt, nextOccurrence.endsAt)}
        />
      )}

      {!isOpenSlot && (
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
              members={evaluators.map((e) => ({
                id: e.userId,
                name: e.name,
                avatar: e.avatarUrl,
              }))}
              size={30}
              maxVisible={4}
              hasLabel={false}
            />
            <span className={styles.sideFooterLabel}>Avaliadores designados</span>
          </div>
        </div>
      )}
    </div>
  );
};

const SideCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  footer: string;
}> = ({ icon, label, value, footer }) => (
  <div className={styles.sideCard}>
    <div className={styles.sideRow}>
      <span className={styles.sideIcon}>{icon}</span>
      <span className={styles.sideLabel}>{label}</span>
    </div>
    <span className={styles.sideValue}>{value}</span>
    <span className={styles.sideFooterLabel}>{footer}</span>
  </div>
);

export default CurrentSessionEvaluationBanner;
