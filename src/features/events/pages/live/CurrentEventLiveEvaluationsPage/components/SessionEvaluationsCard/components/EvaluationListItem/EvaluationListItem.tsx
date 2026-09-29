import React from "react";
import clsx from "clsx";
import { TbFileDescription } from "react-icons/tb";
import { LuEye, LuUserCog, LuUserX } from "react-icons/lu";
import styles from "./EvaluationListItem.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { evaluationStatusColors } from "@/features/evaluations/constants/evaluationStatusColor.config";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type { OccurrenceFormAssignmentGroup } from "@/features/events/types/event.live.evaluation.types";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";

const STATUS_LABELS: Record<EvaluationStatus, string> = {
  scheduled: "Agendada",
  available: "Disponível",
  in_progress: "Em andamento",
  paused: "Pausada",
  completed: "Concluída",
  not_evaluated: "Não avaliada",
  no_show: "Não compareceu",
};

type RowActionValue = "evaluate" | "view" | "reassign" | "no-show";

interface EvaluationListItemProps {
  formAssignmentGroup: OccurrenceFormAssignmentGroup;
  canGrade: boolean;
  canManageResources: boolean;
  currentUserId?: string;
  compact?: boolean;
}

const EvaluationListItem: React.FC<EvaluationListItemProps> = ({
  formAssignmentGroup: fa,
  canGrade,
  canManageResources,
  currentUserId,
  compact = false,
}) => {
  const { navigateToMakeEvaluation, navigateToViewEvaluation } = useEvaluationNavigation();

  const statusColor = evaluationStatusColors[fa.aggregateStatus];
  const isCompleted = fa.aggregateStatus === "completed";
  const currentUserRow = fa.evaluators.find((row) => row.evaluator.userId === currentUserId);
  const currentUserEvaluationId = currentUserRow?.evaluation?.id;
  const canAct =
    canGrade &&
    !!currentUserId &&
    !!currentUserRow &&
    fa.aggregateStatus !== "scheduled";

  const lastUpdatedAt = fa.evaluators
    .map((row) => row.evaluation?.updatedAt)
    .filter((value): value is string => Boolean(value))
    .sort((a, b) => Date.parse(b) - Date.parse(a))[0];

  const rowActions = [
    { value: "view" as RowActionValue, label: "Ver detalhes", icon: LuEye },
    ...(canManageResources
      ? [{ value: "reassign" as RowActionValue, label: "Reatribuir avaliador", icon: LuUserCog }]
      : []),
    ...(canManageResources && !isCompleted
      ? [
          {
            value: "no-show" as RowActionValue,
            label: "Marcar como não compareceu",
            icon: LuUserX,
            variant: "danger" as const,
          },
        ]
      : []),
  ];

  const handleRowAction = (value: RowActionValue) => {
    if (value === "evaluate" && currentUserEvaluationId) {
      navigateToMakeEvaluation(currentUserEvaluationId);
      return;
    }
    if (value === "view" && currentUserEvaluationId) {
      navigateToViewEvaluation(currentUserEvaluationId);
      return;
    }
    console.log("[live] evaluation row action stub", value, fa.formAssignment.id);
  };

  return (
    <div className={clsx(styles.row, compact && styles.compact)}>
      <div className={styles.info}>
        <span className={clsx(styles.formIcon, compact && styles.formIconCompact)} aria-hidden="true">
          <TbFileDescription size={compact ? 16 : 24} />
        </span>
        <div className={styles.formText}>
          <h3 className={styles.formName}>{fa.formName}</h3>
          <div className={styles.evaluatorsInline}>
            <AvatarGroup
              members={fa.evaluators.map((row) => ({
                id: row.evaluator.userId,
                name: row.evaluator.name,
                avatar: row.evaluator.avatarUrl,
              }))}
              size={compact ? 20 : 26}
              maxVisible={compact ? 2 : 3}
              hasLabel={false}
            />
            {!compact && (
              <span className={styles.evaluatorsCount}>
                {fa.evaluators.length} {fa.evaluators.length === 1 ? "avaliador" : "avaliadores"}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        {!compact && lastUpdatedAt && (
          <span className={styles.time}>Há {formatRelativeTimeFromNow(lastUpdatedAt)}</span>
        )}
        <span className={styles.statusBadge} style={{ color: statusColor?.text, background: statusColor?.bg }}>
          {STATUS_LABELS[fa.aggregateStatus]}
        </span>
        {canGrade && (
          <Button
            scheme="primary"
            variant={isCompleted ? "outline" : "filled"}
            size={compact ? "xs" : "md"}
            disabled={!canAct}
            onClick={() => handleRowAction(isCompleted ? "view" : "evaluate")}
          >
            {isCompleted ? "Ver" : "Avaliar"}
          </Button>
        )}
        {!compact && (
          <ActionDropdown
            iconOnly
            buttonVariant="ghost"
            buttonScheme="neutral"
            showChevron={false}
            ariaLabel="Mais ações da avaliação"
            actions={rowActions}
            onSelect={handleRowAction}
            dropdownMaxWidth={400}
          />
        )}
      </div>
    </div>
  );
};

export default EvaluationListItem;
