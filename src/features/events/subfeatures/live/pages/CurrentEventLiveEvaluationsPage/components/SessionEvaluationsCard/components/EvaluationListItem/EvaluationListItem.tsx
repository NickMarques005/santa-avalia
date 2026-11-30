import React, { useState } from "react";
import clsx from "clsx";
import styles from "./EvaluationListItem.module.scss";
import EvaluationMainRow from "./components/EvaluationMainRow";
import EvaluatorList from "./components/EvaluatorList";
import { LuLock } from "react-icons/lu";
import { OPEN_STATUSES, lockWarningDescription } from "./EvaluationListItem.helpers";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import { lockReasonTitle } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import type { OccurrenceFormAssignmentGroup } from "@/features/events/types/event.live.evaluation.types";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { useEvaluationRowActions } from "@/features/evaluations/hooks/useEvaluationRowActions";

interface EvaluationListItemProps {
  formAssignmentGroup: OccurrenceFormAssignmentGroup;
  canGrade: boolean;
  currentUserId?: string;
  compact?: boolean;
  // Sem fundo/borda: a linha vira item de lista separado por divisor (dentro do card do projeto).
  flat?: boolean;
  // Fim da sessão do vínculo — base do "Atrasada há X".
  dueAt?: string | null;
  // false quando o card do projeto já mostra o X/Y (projeto com um único vínculo) — evita repetir a contagem.
  showProgress?: boolean;
  // Lista de avaliadores aberta. A lista do board é virtualizada (a linha desmonta ao sair da tela): quem guarda o
  // estado é o pai — este componente só lê o valor inicial e avisa quando o usuário alterna.
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

// Um vínculo (form × projeto) no live: a linha principal (ações gerais) + a lista de avaliadores (uma avaliação cada).
// `canManageEvaluations` (resolvido pelo backend) libera ver a avaliação de terceiros e as ações de gestão.
const EvaluationListItem: React.FC<EvaluationListItemProps> = ({
  formAssignmentGroup: fa,
  canGrade,
  currentUserId,
  compact = false,
  flat = false,
  dueAt,
  showProgress = true,
  defaultExpanded = false,
  onExpandedChange,
}) => {
  const { event } = useCurrentEventLive();
  const canManage = event?.permissions.canManageEvaluations === true;
  const [expanded, setExpanded] = useState(defaultExpanded);
  const { handleAction, isManaging, dialogs } = useEvaluationRowActions({
    canManage,
    fallbackEventId: fa.formAssignment.eventId,
  });

  // Todas as avaliações abertas bloqueadas → um aviso só no vínculo (visível mesmo fechado); senão, aviso por linha.
  const openEvaluations = fa.evaluators.flatMap(({ evaluation }) =>
    evaluation && OPEN_STATUSES.includes(evaluation.status) ? [evaluation] : [],
  );
  const allLocked = openEvaluations.length > 0 && openEvaluations.every((evaluation) => !!evaluation.lockedAt);
  const sharedLockReason = openEvaluations.every((e) => e.lockReason === openEvaluations[0]?.lockReason)
    ? openEvaluations[0]?.lockReason
    : null;

  const toggleExpanded = () => {
    setExpanded(!expanded);
    onExpandedChange?.(!expanded);
  };

  return (
    <div className={clsx(styles.row, compact && styles.compact, flat && styles.flat)}>
      <EvaluationMainRow
        formAssignmentGroup={fa}
        canGrade={canGrade}
        canManage={canManage}
        currentUserId={currentUserId}
        compact={compact}
        dueAt={dueAt}
        showProgress={showProgress}
        expanded={expanded}
        onToggleExpanded={toggleExpanded}
        disabled={isManaging}
        onAction={handleAction}
      />
      {allLocked && (
        <AlertMessage dismissible={false}
          variant="warning"
          compact
          icon={LuLock}
          iconSize={14}
          className={styles.lockWarning}
          title={
            openEvaluations.length === 1 ? lockReasonTitle(sharedLockReason) : `${lockReasonTitle(sharedLockReason)} em todas as avaliações`
          }
          description={lockWarningDescription(sharedLockReason, openEvaluations.length > 1)}
        />
      )}
      {expanded && (
        <EvaluatorList
          rows={fa.evaluators}
          currentUserId={currentUserId}
          canManage={canManage}
          compact={compact}
          dueAt={dueAt}
          disabled={isManaging}
          showLockWarning={!allLocked}
          onAction={handleAction}
        />
      )}
      {dialogs}
    </div>
  );
};

export default EvaluationListItem;
