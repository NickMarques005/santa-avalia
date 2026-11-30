import React from "react";
import { TbCalendarEvent, TbChevronRight, TbClock, TbMapPin } from "react-icons/tb";
import styles from "./LiveProjectSessionsSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import { computeProjectProgress } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
import { splitSessionTitle } from "@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage/helpers/splitSessionTitle.helper";
import { TEMPORAL_STATE_META } from "@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage/components/LiveSessionDetailsPanel/constants/temporalState.constants";
import type { OccurrenceEvaluationGroup, OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";

interface LiveProjectSessionsSectionProps {
  groups: OccurrenceEvaluationGroup[];
  isLoading?: boolean;
  onSelectSession: (sessionId: string) => void;
}

// Mesma paleta usada pelos demais chips de estado temporal da aba (ver
// SessionEvaluationGroupCard) — só os ícones vêm de TEMPORAL_STATE_META, que
// já é a fonte única (ver LiveSessionDetailsPanel) pro par ícone/rótulo.
const STATE_COLOR: Record<OccurrenceTemporalState, string> = {
  active: "#e11d48",
  future: "#4f46e5",
  ended: "#94a3b8",
};

const LiveProjectSessionsSection: React.FC<LiveProjectSessionsSectionProps> = ({
  groups,
  isLoading = false,
  onSelectSession,
}) => {
  return (
    <PageSectionCard
      title="Sessões"
      description="Sessões do evento em que este projeto tem ao menos 1 avaliação designada"
      icon={TbCalendarEvent}
      iconSize={18}
      hasDivider={false}
    >
      {isLoading ? (
        <div className={styles.grid} aria-busy="true">
          {[0, 1].map((index) => (
            <div key={index} className={styles.skeletonCard} />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <EmptyStateFallback
          title="Nenhuma sessão com horário marcado"
          description="Avaliações fora de sessão ficam disponíveis durante todo o evento, no horário livre."
          illustrationSrc={images.state_images.illustrations.small_document_empty}
          size="small"
          showCircularBackground
          centered
        />
      ) : (
        <div className={styles.grid}>
          {groups.map((group) => {
            const project = group.projects[0];
            const { totalEvaluations, completedEvaluations } = project
              ? computeProjectProgress(project)
              : { totalEvaluations: 0, completedEvaluations: 0 };
            const progress = totalEvaluations > 0 ? (completedEvaluations / totalEvaluations) * 100 : 0;

            const meta = TEMPORAL_STATE_META[group.temporalState];
            const StateIcon = meta.icon;
            const stateColor = STATE_COLOR[group.temporalState];
            const { main, sub } = splitSessionTitle(group.occurrence.meta?.title);
            const location = group.occurrence.meta?.location;

            return (
              <button
                key={group.occurrence.id}
                type="button"
                className={styles.card}
                style={{ "--state-color": stateColor } as React.CSSProperties}
                onClick={() => onSelectSession(group.occurrence.id)}
              >
                <div className={styles.cardHead}>
                  <span className={styles.stateChip}>
                    <StateIcon size={12} />
                    {meta.label}
                  </span>
                  <TbChevronRight className={styles.chevron} size={16} aria-hidden="true" />
                </div>

                <div className={styles.titleBlock}>
                  <h2 className={styles.title}>{main}</h2>
                  {sub && <span className={styles.subtitle}>{sub}</span>}
                </div>

                <div className={styles.metaRow}>
                  <span className={styles.metaItem}>
                    <TbClock size={13} />
                    {formatLiveTimeRange(group.occurrence.startsAt, group.occurrence.endsAt)}
                  </span>
                  {location && (
                    <span className={styles.metaItem}>
                      <TbMapPin size={13} />
                      {location}
                    </span>
                  )}
                </div>

                <div className={styles.progressBlock}>
                  <GenericProgressBar
                    progress={progress}
                    height={5}
                    color={stateColor}
                    className={styles.progressBar}
                  />
                  <span className={styles.progressText}>
                    {completedEvaluations}/{totalEvaluations}{" "}
                    {totalEvaluations === 1 ? "avaliação" : "avaliações"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </PageSectionCard>
  );
};

export default LiveProjectSessionsSection;
