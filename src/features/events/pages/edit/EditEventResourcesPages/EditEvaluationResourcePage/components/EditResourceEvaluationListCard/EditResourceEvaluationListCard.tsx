import React from "react";
import { LuClipboardCheck, LuClock } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import { formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";
import {
  EvaluationItemActionHandlers,
  getEvaluationItemActions,
  handleEvaluationItemAction,
} from "../../constants/evaluationItem.actions";
import { getEvaluationFlagBadges, getEvaluationStatusBadge } from "../../constants/evaluationStatusBadge.config";
import styles from "../../../EditResourceCard.module.scss";

interface EditResourceEvaluationListCardProps extends EvaluationItemActionHandlers {
  evaluation: BaseEvaluationItem;
}

// Linha de avaliação para a visualização em lista (e mobile) — mesmos dados do card de grade, em horizontal.
const EditResourceEvaluationListCard: React.FC<EditResourceEvaluationListCardProps> = ({ evaluation, ...handlers }) => {
  const statusBadge = getEvaluationStatusBadge(evaluation.status);
  const flagBadges = getEvaluationFlagBadges(evaluation);
  const showGrade = evaluation.status === "completed" && hasFinalGrade(evaluation.finalGrade);

  return (
    <div
      className={styles.listCard}
      onClick={() => handlers.onOpenEvaluation?.(evaluation)}
      role="button"
      tabIndex={0}
    >
      <div className={styles.listLead}>
        {evaluation.projectImageUrl ? (
          <img src={evaluation.projectImageUrl} alt={evaluation.projectName} />
        ) : (
          <LuClipboardCheck size={24} />
        )}
      </div>

      <div className={styles.listMain}>
        <div className={styles.listTitleRow}>
          <h3 className={styles.listTitle} title={evaluation.projectName}>
            {evaluation.projectName}
          </h3>
          <EventResourceStatusBadge label={statusBadge.label} variant={statusBadge.variant} icon={statusBadge.icon} />
          {flagBadges.map((badge) => (
            <EventResourceStatusBadge key={badge.label} label={badge.label} variant={badge.variant} icon={badge.icon} />
          ))}
        </div>
        <p className={styles.listSub}>
          <span>{evaluation.title}</span>
        </p>
      </div>

      <div className={styles.listMeta}>
        {showGrade && <span className={styles.gradeBadge}>{formatFinalGrade(evaluation.finalGrade)}</span>}
        <span className={styles.metaItem}>
          <AvatarGroup
            members={[
              {
                id: evaluation.evaluator.id,
                name: evaluation.evaluator.name,
                avatar: evaluation.evaluator.avatarUrl,
              },
            ]}
            maxVisible={1}
            size={24}
            hasLabel={false}
          />
          {evaluation.evaluator.name}
        </span>
        <span className={styles.metaItem}>
          <LuClock size={13} /> {formatCompactRelativeTime(evaluation.updatedAt)}
        </span>
      </div>

      <div className={styles.listActions} onClick={(e) => e.stopPropagation()}>
        <ActionDropdown
          iconOnly
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="md"
          showChevron={false}
          actions={getEvaluationItemActions(evaluation, handlers.canManage)}
          onSelect={(value) => handleEvaluationItemAction(value, evaluation, handlers)}
          dropdownMaxWidth={300}
          ariaLabel={`Ações da avaliação de ${evaluation.projectName}`}
        />
      </div>
    </div>
  );
};

export default EditResourceEvaluationListCard;
