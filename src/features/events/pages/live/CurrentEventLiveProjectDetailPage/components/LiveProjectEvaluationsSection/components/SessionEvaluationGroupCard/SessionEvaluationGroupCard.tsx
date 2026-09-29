import React from "react";
import clsx from "clsx";
import { TbClipboardCheck, TbClock } from "react-icons/tb";
import styles from "./SessionEvaluationGroupCard.module.scss";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import EvaluationListItem from "@/features/events/pages/live/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem";
import { formatLiveTimeRange } from "@/features/events/helpers/live/formatLiveClock";
import { splitSessionTitle } from "@/features/events/pages/live/CurrentEventLiveSessionsPage/helpers/splitSessionTitle.helper";
import { TEMPORAL_STATE_META } from "@/features/events/pages/live/CurrentEventLiveSessionsPage/components/LiveSessionDetailsPanel/constants/temporalState.constants";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";

interface SessionEvaluationGroupCardProps {
  group: OccurrenceEvaluationGroup;
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
  defaultExpanded?: boolean;
}

const SessionEvaluationGroupCard: React.FC<SessionEvaluationGroupCardProps> = ({
  group,
  canGrade,
  canManageResources,
  currentUserId,
  defaultExpanded = false,
}) => {
  const project = group.projects[0];
  const formAssignments = project?.formAssignments ?? [];
  const { main, sub } = splitSessionTitle(group.occurrence.meta?.title);

  const totalEvaluations = formAssignments.reduce((acc, fa) => acc + fa.evaluators.length, 0);
  const completedEvaluations = formAssignments.reduce(
    (acc, fa) => acc + fa.evaluators.filter((row) => row.evaluation?.status === "completed").length,
    0,
  );

  const stateMeta = TEMPORAL_STATE_META[group.temporalState];
  const StateIcon = stateMeta.icon;

  return (
    <div className={styles.wrapper}>
      <CustomCollapsibleSection
        defaultExpanded={defaultExpanded}
        className={styles.section}
        titleContent={
          <div className={styles.titleBlock}>
            <span className={styles.headIcon} aria-hidden="true">
              <TbClipboardCheck size={20} />
            </span>
            <div className={styles.titleText}>
              <h2 className={styles.sessionName}>{main}</h2>
              <span className={styles.metaChip}>
                <TbClock size={14} />
                {group.isUnassigned
                  ? "Disponível durante todo o evento"
                  : formatLiveTimeRange(group.occurrence.startsAt, group.occurrence.endsAt)}
                {sub && <span className={styles.subtitle}>· {sub}</span>}
              </span>
            </div>
          </div>
        }
        extraContent={
          <div className={styles.extraRow}>
            <span className={styles.countBadge}>
              {completedEvaluations}/{totalEvaluations} {totalEvaluations === 1 ? "avaliação" : "avaliações"}
            </span>
            <span className={clsx(styles.stateBadge, styles[`state-${group.temporalState}`])}>
              <StateIcon size={13} />
              {stateMeta.label}
            </span>
          </div>
        }
        collapsibleContent={
          <div className={styles.evaluationsList}>
            {formAssignments.map((fa) => (
              <EvaluationListItem
                key={fa.formAssignment.id}
                formAssignmentGroup={fa}
                canGrade={canGrade}
                canManageResources={canManageResources}
                currentUserId={currentUserId}
              />
            ))}
          </div>
        }
      />
    </div>
  );
};

export default SessionEvaluationGroupCard;
