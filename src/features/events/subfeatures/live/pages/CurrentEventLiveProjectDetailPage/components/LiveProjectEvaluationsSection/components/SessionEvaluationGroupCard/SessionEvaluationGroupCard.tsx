import React from "react";
import clsx from "clsx";
import { TbBroadcast, TbCalendarEvent, TbCircleCheck, TbClock } from "react-icons/tb";
import type { IconType } from "react-icons";
import styles from "./SessionEvaluationGroupCard.module.scss";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import CustomCollapsibleSection from "@/shared/components/composition/collapsible/CustomCollapsibleSection";
import EvaluationListItem from "@/features/events/subfeatures/live/pages/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem";
import { formatLiveTimeRange } from "@/features/events/subfeatures/live/helpers/formatLiveClock";
import { computeProjectProgress } from "@/features/events/subfeatures/live/helpers/computeLiveSessionOverview";
import { splitSessionTitle } from "@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage/helpers/splitSessionTitle.helper";
import { TEMPORAL_STATE_META } from "@/features/events/subfeatures/live/pages/CurrentEventLiveSessionsPage/components/LiveSessionDetailsPanel/constants/temporalState.constants";
import type {
  OccurrenceEvaluationGroup,
  OccurrenceTemporalState,
} from "@/features/events/types/event.live.evaluation.types";

type Tile = { icon: IconType; color: string };

// Horário livre usa o mesmo tile da aba Avaliações; sessões com horário trocam ícone e cor pelo estado.
const UNASSIGNED_TILE: Tile = { icon: TbClock, color: "#d97706" };
const STATE_TILE: Record<OccurrenceTemporalState, Tile> = {
  active: { icon: TbBroadcast, color: "#dc2626" },
  future: { icon: TbCalendarEvent, color: "#6366f1" },
  ended: { icon: TbCircleCheck, color: "#64748b" },
};

interface SessionEvaluationGroupCardProps {
  group: OccurrenceEvaluationGroup;
  canGrade: boolean;
  currentUserId?: string;
  defaultExpanded?: boolean;
}

const SessionEvaluationGroupCard: React.FC<SessionEvaluationGroupCardProps> = ({
  group,
  canGrade,
  currentUserId,
  defaultExpanded = false,
}) => {
  const project = group.projects[0];
  const formAssignments = project?.formAssignments ?? [];
  const { main, sub } = splitSessionTitle(group.occurrence.meta?.title);

  // Vínculo aberto que ninguém pegou conta como 1 prevista (mesma regra do resto do live).
  const { totalEvaluations, completedEvaluations } = project
    ? computeProjectProgress(project)
    : { totalEvaluations: 0, completedEvaluations: 0 };

  const stateMeta = TEMPORAL_STATE_META[group.temporalState];
  const StateIcon = stateMeta.icon;
  const tile = group.isUnassigned ? UNASSIGNED_TILE : STATE_TILE[group.temporalState];

  return (
    <div className={styles.wrapper}>
      <CustomCollapsibleSection
        defaultExpanded={defaultExpanded}
        className={styles.section}
        titleContent={
          <div className={styles.titleBlock}>
            <IconTile icon={tile.icon} size={40} color={tile.color} />
            <div className={styles.titleText}>
              <h2 className={styles.sessionName}>{main}</h2>
              <span className={styles.metaChip}>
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
