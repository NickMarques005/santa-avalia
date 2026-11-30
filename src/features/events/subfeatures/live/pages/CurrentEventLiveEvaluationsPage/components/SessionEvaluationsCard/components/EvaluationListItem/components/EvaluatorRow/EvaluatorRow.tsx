import React from "react";
import { LuChartColumn, LuEye, LuLock } from "react-icons/lu";
import styles from "../../EvaluationListItem.module.scss";
import { FaUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import EvaluationStatusPill from "@/features/evaluations/components/_shared/EvaluationStatusPill";
import EvaluationStopwatchChip from "@/features/evaluations/components/_shared/EvaluationStopwatch/EvaluationStopwatchChip";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import ExternalEvaluatorBadge from "@/features/external-evaluation/components/ExternalEvaluatorBadge";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { OccurrenceEvaluatorRow } from "@/features/events/types/event.live.evaluation.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { lockReasonTitle } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import {
  getEvaluationManageActions,
  type EvaluationRowActionType,
} from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import {
  OPEN_STATUSES,
  VIEWABLE_STATUSES,
  activityLabel,
  getSelfNoShowAction,
  lockWarningDescription,
  type OnEvaluationAction,
} from "../../EvaluationListItem.helpers";

interface EvaluatorRowProps {
  row: OccurrenceEvaluatorRow;
  isCurrentUser: boolean;
  canManage: boolean;
  compact: boolean;
  dueAt?: string | null;
  disabled: boolean;
  // false quando o vínculo inteiro está bloqueado — o aviso único fica no item, não em cada linha.
  showLockWarning: boolean;
  onAction: OnEvaluationAction;
}

// Uma avaliação (um avaliador do vínculo). Tudo no menu: ver respostas (a própria sempre; a dos outros só para gestor)
// e as ações de gestão dessa avaliação (reabrir, voltar a disponível, bloquear/desbloquear, não compareceu).
const EvaluatorRow: React.FC<EvaluatorRowProps> = ({
  row: { evaluator, evaluation },
  isCurrentUser,
  canManage,
  compact,
  dueAt,
  disabled,
  showLockWarning,
  onAction,
}) => {
  const status = evaluation?.status ?? "scheduled";
  const isOpen = OPEN_STATUSES.includes(status);
  const isLocked = !!evaluation?.lockedAt && isOpen;
  // "Tempo por avaliação": tempo restante (ou excedente) ao vivo; encerrada mostra o tempo usado.
  const timerMinutes = useCurrentEventLive().event?.settings?.evaluation?.evaluationTimerMinutes ?? null;

  const actions: ActionDropdownOption<EvaluationRowActionType>[] = evaluation
    ? [
        ...((isCurrentUser || canManage) && VIEWABLE_STATUSES.includes(status)
          ? [{ label: "Ver respostas", value: "view" as const, icon: LuEye }]
          : []),
        ...(canManage && status === "completed"
          ? [{ label: "Ver resultados", value: "results" as const, icon: LuChartColumn }]
          : []),
        // Descartada continua listada (marcada): o menu traz "Restaurar"; enviadas trazem "Descartar".
        ...(canManage
          ? getEvaluationManageActions(evaluation)
          : isCurrentUser
            ? getSelfNoShowAction(evaluation)
            : []),
      ]
    : [];

  return (
    <li className={styles.evaluatorRow}>
      <AvatarWrap
        src={evaluator.avatarUrl}
        alt={evaluator.name}
        icon={FaUser}
        variant="filled"
        scheme="white"
        shape={"circle"}
        size={compact ? 28 : 34}
      />
      <span className={styles.evaluatorName}>
        {evaluator.name}
        {isCurrentUser && " (você)"}
        {evaluator.isExternal && <ExternalEvaluatorBadge />}
        {evaluator.isInvited && <ExternalEvaluatorBadge variant="invited" />}
      </span>
      {isLocked && (
        <LuLock
          size={13}
          className={styles.lockedIcon}
          aria-label={lockReasonTitle(evaluation?.lockReason)}
          title={lockReasonTitle(evaluation?.lockReason)}
        />
      )}
      {!compact && evaluation?.updatedAt && status !== "overdue" && (
        <span className={styles.time}>{activityLabel(evaluation.updatedAt)}</span>
      )}
      <EvaluationStopwatchChip timer={evaluation?.timer} durationMinutes={timerMinutes} finished={!isOpen} />
      <EvaluationStatusPill
        status={status}
        startedLate={evaluation?.startedLate}
        discarded={evaluation?.discarded}
        dueAt={dueAt}
        className={styles.statusBadge}
      />
      {!compact && evaluation && actions.length > 0 && (
        <ActionDropdown
          iconOnly
          buttonVariant="ghost"
          buttonScheme="neutral"
          showChevron={false}
          ariaLabel={`Ações da avaliação de ${evaluator.name}`}
          disabled={disabled}
          actions={actions}
          onSelect={(action) => onAction(action, [evaluation], evaluator.name)}
          dropdownMaxWidth={400}
        />
      )}
      {isLocked && showLockWarning && (
        <AlertMessage dismissible={false}
          variant="warning"
          compact
          icon={LuLock}
          iconSize={14}
          className={styles.lockWarning}
          title={lockReasonTitle(evaluation?.lockReason)}
          description={lockWarningDescription(evaluation?.lockReason, false)}
        />
      )}
    </li>
  );
};

export default EvaluatorRow;
