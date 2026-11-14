import React from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { TbFileDescription } from "react-icons/tb";
import { LuChartColumn, LuChevronDown, LuFileText, LuLock, LuLockOpen, LuUserX } from "react-icons/lu";
import styles from "../../EvaluationListItem.module.scss";
import { isManuallyUnlockable } from "@/features/evaluations/helpers/evaluationEditBlock.helpers";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import { buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import type { OccurrenceFormAssignmentGroup } from "@/features/events/types/event.live.evaluation.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type { EvaluationRowActionType } from "@/features/events/pages/edit/EditEventResourcesPages/EditEvaluationResourcePage/constants/evaluationItem.actions";
import {
  ASSIGNMENT_STATUS_COLORS,
  OPEN_STATUSES,
  activityLabel,
  describeAssignmentProgress,
  getAssignmentProgressStatus,
  type OnEvaluationAction,
} from "../../EvaluationListItem.helpers";

interface EvaluationMainRowProps {
  formAssignmentGroup: OccurrenceFormAssignmentGroup;
  canGrade: boolean;
  canManage: boolean;
  currentUserId?: string;
  compact: boolean;
  dueAt?: string | null;
  showProgress: boolean;
  expanded: boolean;
  onToggleExpanded: () => void;
  disabled: boolean;
  onAction: OnEvaluationAction;
}

// O vínculo (form × projeto) como um todo: info, status agregado, o botão da MINHA avaliação (Avaliar/Continuar) e um
// menu só com ações GERAIS — resultados do vínculo e gestão em lote. Ações de uma avaliação ficam na linha do avaliador.
// Fragmento: info/ações são filhos diretos do `.row` (flex-wrap) do EvaluationListItem.
const EvaluationMainRow: React.FC<EvaluationMainRowProps> = ({
  formAssignmentGroup: fa,
  canGrade,
  canManage,
  currentUserId,
  compact,
  dueAt,
  showProgress,
  expanded,
  onToggleExpanded,
  disabled,
  onAction,
}) => {
  const { navigateToMakeEvaluation, navigateToViewEvaluation } = useEvaluationNavigation();
  const navigate = useNavigate();
  const { eventId, event } = useCurrentEventLive();
  // Atalho pro formulário em Recursos (editar / abrir revisão em rascunho) — quem gerencia recursos ou avaliações.
  const formPath =
    eventId && (event?.permissions.canManageResources || canManage)
      ? buildFormDetailPath(eventId, fa.formAssignment.formId)
      : null;

  const myEvaluation = fa.evaluators.find((row) => row.evaluator.userId === currentUserId)?.evaluation;
  const myStatus = myEvaluation?.status;
  const evaluations = fa.evaluators.flatMap((row) => (row.evaluation ? [row.evaluation] : []));
  const openEvaluations = evaluations.filter((evaluation) => OPEN_STATUSES.includes(evaluation.status));

  // Botão da MINHA avaliação; quem não é avaliador do vínculo não o vê. Enviada: "Ver respostas" fica no menu da minha
  // linha — só o modo compacto (sem menus) mantém o botão.
  const primaryAction =
    !canGrade || !myEvaluation || myStatus === "no_show" || myStatus === "not_evaluated" || (myStatus === "completed" && !compact)
      ? null
      : myStatus === "completed"
        ? { label: "Ver respostas", onClick: () => navigateToViewEvaluation(myEvaluation.id), view: true }
        : {
            label: myStatus === "in_progress" ? "Continuar" : "Avaliar",
            onClick: () => navigateToMakeEvaluation(myEvaluation.id),
            disabled: !!myEvaluation.lockedAt || (myStatus !== "available" && myStatus !== "overdue" && myStatus !== "in_progress"),
          };

  // Resultados (consolidação do vínculo): só gestão — com o evento em andamento o avaliador ainda não os vê
  // (`projectResultAccess`); depois do evento ele chega pela própria avaliação.
  const resultsEvaluationId = canManage ? evaluations[0]?.id : undefined;

  const actions: ActionDropdownOption<EvaluationRowActionType>[] = [
    ...(resultsEvaluationId ? [{ label: "Ver resultados", value: "results" as const, icon: LuChartColumn }] : []),
    ...(formPath ? [{ label: "Ver formulário", value: "form" as const, icon: LuFileText }] : []),
    ...(canManage && openEvaluations.some((evaluation) => !evaluation.lockedAt)
      ? [{ label: "Bloquear respostas de todas", value: "lock" as const, icon: LuLock }]
      : []),
    ...(canManage && openEvaluations.some(isManuallyUnlockable)
      ? [{ label: "Desbloquear respostas de todas", value: "unlock" as const, icon: LuLockOpen }]
      : []),
    ...(canManage && openEvaluations.length > 0
      ? [{ label: "Marcar grupo como não compareceu", value: "noShow" as const, icon: LuUserX, variant: "danger" as const }]
      : []),
  ];

  const lastUpdatedAt = evaluations
    .map((evaluation) => evaluation.updatedAt)
    .filter((value): value is string => Boolean(value))
    .sort((a, b) => Date.parse(b) - Date.parse(a))[0];

  // Na aba paginada as linhas do vínculo podem estar em páginas diferentes: o total certo vem do servidor.
  const completedCount =
    fa.summary?.completed ?? evaluations.filter((evaluation) => evaluation.status === "completed").length;
  const totalCount = fa.summary?.total ?? fa.evaluators.length;
  const countOf = (status: string) => evaluations.filter((evaluation) => evaluation.status === status).length;
  const progressCounts = {
    total: totalCount,
    completed: completedCount,
    inProgress: fa.summary?.inProgress ?? countOf("in_progress"),
    overdue: fa.summary?.overdue ?? countOf("overdue"),
  };
  // Status do vínculo inteiro (todos os avaliadores) — cada avaliação tem o seu na lista de avaliadores.
  const progressStatus = getAssignmentProgressStatus(progressCounts, fa.aggregateStatus);
  const progress = describeAssignmentProgress(progressStatus, progressCounts, dueAt);
  const progressColor = ASSIGNMENT_STATUS_COLORS[progressStatus];

  // Só o ícone do status. No compacto ele fica na linha da info: a linha de ações (coluna) só existe se houver botão,
  // senão sobrava uma linha inteira só com o ícone.
  const statusBadge = (
    <span
      className={clsx(styles.statusIconBadge, compact && styles.statusIconBadgeCompact)}
      style={{ color: progressColor.text, background: progressColor.bg }}
      role="img"
      aria-label={progress.detail}
      title={progress.detail}
    >
      <progress.Icon size={compact ? 13 : 15} aria-hidden="true" />
    </span>
  );

  return (
    <>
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
            <button
              type="button"
              className={styles.evaluatorsToggle}
              aria-expanded={expanded}
              onClick={onToggleExpanded}
            >
              {showProgress ? (
                <>
                  {completedCount}/{totalCount}{" "}
                  {compact ? "concluídas" : totalCount === 1 ? "avaliação concluída" : "avaliações concluídas"}
                </>
              ) : (
                `${totalCount} ${totalCount === 1 ? "avaliador" : "avaliadores"}`
              )}
              <LuChevronDown
                size={14}
                className={clsx(styles.toggleChevron, expanded && styles.toggleChevronOpen)}
              />
            </button>
          </div>
        </div>
        {compact && <span className={styles.compactStatus}>{statusBadge}</span>}
      </div>

      {(!compact || primaryAction) && (
        <div className={styles.actions}>
          {!compact && lastUpdatedAt && progressStatus !== "overdue" && (
            <span className={styles.time}>{activityLabel(lastUpdatedAt)}</span>
          )}
          {!compact && statusBadge}
          {primaryAction && (
            <Button
              scheme="primary"
              variant={"view" in primaryAction ? "outline" : "filled"}
              size={compact ? "xs" : "md"}
              disabled={"disabled" in primaryAction ? primaryAction.disabled : false}
              onClick={primaryAction.onClick}
            >
              {primaryAction.label}
            </Button>
          )}
          {!compact && actions.length > 0 && (
            <ActionDropdown
              iconOnly
              buttonVariant="ghost"
              buttonScheme="neutral"
              showChevron={false}
              ariaLabel="Ações do vínculo"
              disabled={disabled}
              actions={actions}
              onSelect={(action) =>
                action === "form" && formPath
                  ? navigate(formPath)
                  : action === "results" && resultsEvaluationId
                  ? onAction("results", evaluations.filter((evaluation) => evaluation.id === resultsEvaluationId))
                  : onAction(action, openEvaluations)
              }
              dropdownMaxWidth={400}
            />
          )}
        </div>
      )}
    </>
  );
};

export default EvaluationMainRow;
