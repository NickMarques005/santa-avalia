import React, { useState } from "react";
import clsx from "clsx";
import { LuClipboardCheck, LuClock } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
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

interface EditResourceEvaluationCardProps extends EvaluationItemActionHandlers {
  evaluation: BaseEvaluationItem;
}

// Card de grade de uma avaliação do evento — capa é a miniatura do formulário, badges de status/marcas, nota à direita e o avaliador
// no rodapé. Mesma estrutura do EditProjectGridCard.
const EditResourceEvaluationCard: React.FC<EditResourceEvaluationCardProps> = ({ evaluation, ...handlers }) => {
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  const statusBadge = getEvaluationStatusBadge(evaluation.status);
  const flagBadges = getEvaluationFlagBadges(evaluation);
  const showGrade = evaluation.status === "completed" && hasFinalGrade(evaluation.finalGrade);
  const isInProgress = evaluation.status === "in_progress";
  const progressPct =
    isInProgress && evaluation.questionsTotal
      ? Math.min(100, Math.round(((evaluation.answeredCount ?? 0) / evaluation.questionsTotal) * 100))
      : null;
  const cover = evaluation.formSnapshotUrl;

  return (
    <div
      className={styles.card}
      data-hover-reveal-root
      onClick={() => handlers.onOpenEvaluation?.(evaluation)}
      role="button"
      tabIndex={0}
    >
      <HoverRevealWrapper
        className={styles.coverWrap}
        visible={actionsMenuOpen}
        reveal={
          <ActionDropdown
            iconOnly
            buttonVariant="filled"
            buttonScheme="white"
            buttonSize="sm"
            iconSize={18}
            showChevron={false}
            actions={getEvaluationItemActions(evaluation)}
            onSelect={(value) => handleEvaluationItemAction(value, evaluation, handlers)}
            onOpenChange={setActionsMenuOpen}
            dropdownMaxWidth={300}
            ariaLabel={`Ações da avaliação de ${evaluation.projectName}`}
          />
        }
      >
        <div className={clsx(styles.cover, !cover && styles.coverFallback)}>
          {cover ? <img src={cover} alt={evaluation.title} /> : <LuClipboardCheck size={32} />}
          {!!evaluation.round && evaluation.round > 1 && (
            <span className={styles.coverCorner}>Rodada {evaluation.round}</span>
          )}
          {evaluation.projectImageUrl && (
            <span className={styles.projectWrap}>
              <img src={evaluation.projectImageUrl} alt={evaluation.projectName} />
            </span>
          )}
        </div>
      </HoverRevealWrapper>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge label={statusBadge.label} variant={statusBadge.variant} icon={statusBadge.icon} />
            {flagBadges.map((badge) => (
              <EventResourceStatusBadge key={badge.label} label={badge.label} variant={badge.variant} icon={badge.icon} />
            ))}
            {showGrade && <span className={styles.gradeBadge}>{formatFinalGrade(evaluation.finalGrade)}</span>}
          </div>

          <div className={styles.titleRow}>
            <h3 className={styles.title}>{evaluation.projectName}</h3>
          </div>
          <p className={styles.description}>{evaluation.title}</p>

          {progressPct !== null && (
            <div className={styles.progressRow}>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
              </div>
              {evaluation.answeredCount ?? 0}/{evaluation.questionsTotal}
            </div>
          )}
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <div className={styles.footerStart}>
              <AvatarGroup
                members={[
                  {
                    id: evaluation.evaluator.id,
                    name: evaluation.evaluator.name,
                    avatar: evaluation.evaluator.avatarUrl,
                  },
                ]}
                maxVisible={1}
                size={26}
                hasLabel={false}
              />
              <span className={styles.evaluatorName}>{evaluation.evaluator.name}</span>
            </div>

            <span className={styles.metaItem}>
              <LuClock size={13} /> {formatCompactRelativeTime(evaluation.updatedAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditResourceEvaluationCard;
