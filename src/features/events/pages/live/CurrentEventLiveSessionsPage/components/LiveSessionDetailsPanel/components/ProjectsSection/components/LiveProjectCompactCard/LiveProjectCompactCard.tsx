import React from "react";
import clsx from "clsx";
import { TbChevronDown, TbFolder } from "react-icons/tb";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import EvaluationListItem from "@/features/events/pages/live/CurrentEventLiveEvaluationsPage/components/SessionEvaluationsCard/components/EvaluationListItem/EvaluationListItem";
import type { OccurrenceProjectGroup } from "@/features/events/types/event.live.evaluation.types";
import styles from "./LiveProjectCompactCard.module.scss";

interface LiveProjectCompactCardProps {
  project: OccurrenceProjectGroup;
  totalEvaluations: number;
  completedEvaluations: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onProjectClick?: (projectId: string) => void;
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
}

const LiveProjectCompactCard: React.FC<LiveProjectCompactCardProps> = ({
  project,
  totalEvaluations,
  completedEvaluations,
  isExpanded,
  onToggleExpand,
  onProjectClick,
  canGrade,
  canManageResources,
  currentUserId,
}) => {
  const disciplineLabel = project.disciplines?.map((d) => d.name).join(" · ");
  const hasFormAssignments = project.formAssignments.length > 0;

  return (
    <li className={styles.row}>
      <div className={styles.summary}>
        <button
          type="button"
          className={styles.thumb}
          onClick={() => onProjectClick?.(project.projectId)}
          aria-label={`Ver projeto ${project.projectName}`}
        >
          {project.projectImageUrl ? (
            <img src={project.projectImageUrl} alt="" />
          ) : (
            <TbFolder size={18} />
          )}
        </button>

        <button
          type="button"
          className={styles.info}
          onClick={() => onProjectClick?.(project.projectId)}
        >
          <h3 className={styles.name}>{project.projectName}</h3>
          {disciplineLabel && (
            <span className={styles.subtitle}>{disciplineLabel}</span>
          )}
        </button>

        <div className={styles.meta}>
          <AvatarGroup
            members={project.formAssignments
              .flatMap((fa) => fa.evaluators)
              .map((row) => ({
                id: row.evaluator.userId,
                name: row.evaluator.name,
                avatar: row.evaluator.avatarUrl,
              }))}
            variant="light"
            maxVisible={3}
            size={22}
            hasLabel={false}
          />
          <span className={styles.evaluationsCount}>
            {completedEvaluations}/{totalEvaluations}
          </span>
          {hasFormAssignments && (
            <button
              type="button"
              className={styles.expandButton}
              aria-expanded={isExpanded}
              aria-label={
                isExpanded ? "Recolher avaliações" : "Ver avaliações deste projeto"
              }
              onClick={onToggleExpand}
            >
              <TbChevronDown
                className={clsx(styles.chevron, isExpanded && styles.chevronOpen)}
                size={16}
              />
            </button>
          )}
        </div>
      </div>

      {isExpanded && hasFormAssignments && (
        <div className={styles.formAssignmentsWrapper}>
          <span className={styles.formAssignmentsLabel}>
            Avaliações deste projeto
          </span>
          {project.formAssignments.map((fa) => (
            <EvaluationListItem
              key={fa.formAssignment.id}
              formAssignmentGroup={fa}
              canGrade={canGrade}
              canManageResources={canManageResources}
              currentUserId={currentUserId}
              compact
            />
          ))}
        </div>
      )}
    </li>
  );
};

export default LiveProjectCompactCard;
