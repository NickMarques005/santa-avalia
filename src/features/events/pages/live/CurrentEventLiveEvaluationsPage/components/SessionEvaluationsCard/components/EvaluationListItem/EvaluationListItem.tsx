import React, { useState } from "react";
import clsx from "clsx";
import { TbFileDescription } from "react-icons/tb";
import {
  LuChevronDown,
  LuEye,
  LuLock,
  LuLockOpen,
  LuUserX,
} from "react-icons/lu";
import styles from "./EvaluationListItem.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { formatDistanceToNowStrict, isPast, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { evaluationStatusColors } from "@/features/evaluations/constants/evaluationStatusColor.config";
import type { EvaluationStatus } from "@/features/evaluations/types/evaluation.types";
import type {
  LiveEvaluationSummary,
  OccurrenceFormAssignmentGroup,
} from "@/features/events/types/event.live.evaluation.types";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import { useManageEvaluation } from "@/features/evaluations/services/useManageEvaluation.api";
import { requestToastService } from "@/resources/toast/requestToastService";
import getRequestErrorMessage from "@/shared/utils/server/getServerResponseErrorMessage";
import stripApiErrorPrefix from "@/shared/utils/server/stripApiErrorPrefix";

const STATUS_LABELS: Record<EvaluationStatus, string> = {
  scheduled: "Agendada",
  available: "Disponível",
  overdue: "Atrasada",
  in_progress: "Em andamento",
  completed: "Concluída",
  not_evaluated: "Não avaliada",
  no_show: "Grupo não compareceu",
};

// "Atrasada há 1 dia" — o prazo é o fim da sessão do vínculo; sem prazo passado (ex.: sem sessão), só "Atrasada".
const overdueLabel = (dueAt?: string | null) =>
  dueAt && isPast(parseISO(dueAt))
    ? `Atrasada há ${formatDistanceToNowStrict(parseISO(dueAt), { locale: ptBR })}`
    : STATUS_LABELS.overdue;

// "Atualizada ontem 19:58" / "Atualizada 5 min atrás" (o texto relativo já vem com "atrás"/"Ontem").
const activityLabel = (iso: string) => {
  const relative = formatRelativeTimeFromNow(iso);
  return `Atualizada ${relative.charAt(0).toLowerCase()}${relative.slice(1)}`;
};

type RowActionValue = "evaluate" | "view" | "lock" | "unlock" | "no-show";

// Ainda não terminou: pode ser bloqueada/desbloqueada ou marcada como "não compareceu".
const OPEN_STATUSES: readonly EvaluationStatus[] = [
  "scheduled",
  "available",
  "overdue",
  "in_progress",
];

// Só estas têm respostas para mostrar (rascunho do autosave ou envio final).
const VIEWABLE_STATUSES: readonly EvaluationStatus[] = [
  "in_progress",
  "completed",
];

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
  const { navigateToMakeEvaluation, navigateToViewEvaluation } =
    useEvaluationNavigation();
  const { run: manageEvaluation, isPending: isManaging } =
    useManageEvaluation();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const toggleExpanded = () => {
    setExpanded(!expanded);
    onExpandedChange?.(!expanded);
  };

  const statusColor = evaluationStatusColors[fa.aggregateStatus];
  // `canManageEvaluations` (já resolvido pelo backend) é a regra de lock/unlock/no-show e de abrir a avaliação de
  // terceiros (`GET /evaluations/:id/detail`). Quem só avalia — ou só gerencia recursos — não vê a de outro avaliador.
  const { event } = useCurrentEventLive();
  const canManage = event?.permissions.canManageEvaluations === true;

  const currentUserRow = fa.evaluators.find(
    (row) => row.evaluator.userId === currentUserId,
  );
  const currentUserEvaluationId = currentUserRow?.evaluation?.id;
  const myStatus = currentUserRow?.evaluation?.status;

  // O botão principal é da MINHA avaliação (não do status agregado do vínculo); quem não é avaliador não o vê.
  const primaryAction: {
    value: "evaluate" | "view";
    label: string;
    disabled?: boolean;
  } | null =
    !canGrade ||
    !currentUserId ||
    !currentUserRow ||
    myStatus === "no_show" ||
    myStatus === "not_evaluated"
      ? null
      : myStatus === "completed"
        ? { value: "view", label: "Ver" }
        : myStatus === "in_progress"
          ? { value: "evaluate", label: "Continuar" }
          : {
              value: "evaluate",
              label: "Avaliar",
              disabled: myStatus !== "available" && myStatus !== "overdue",
            };

  const lastUpdatedAt = fa.evaluators
    .map((row) => row.evaluation?.updatedAt)
    .filter((value): value is string => Boolean(value))
    .sort((a, b) => Date.parse(b) - Date.parse(a))[0];

  // Avaliações ainda abertas do vínculo (uma por avaliador). Vínculo publicado é congelado: NÃO se reatribui avaliador.
  const openEvaluations = fa.evaluators
    .map((row) => row.evaluation)
    .filter(
      (evaluation): evaluation is NonNullable<typeof evaluation> =>
        !!evaluation && OPEN_STATUSES.includes(evaluation.status),
    );
  // Na aba paginada as linhas do vínculo podem estar em páginas diferentes: o total certo vem do servidor.
  const completedCount =
    fa.summary?.completed ??
    fa.evaluators.filter((row) => row.evaluation?.status === "completed").length;
  const totalCount = fa.summary?.total ?? fa.evaluators.length;

  // Ações de gestão sobre um conjunto de avaliações abertas (o vínculo inteiro ou um único avaliador).
  const buildManageActions = (evaluations: LiveEvaluationSummary[]) => [
    ...(canManage && evaluations.some((evaluation) => !evaluation.lockedAt)
      ? [
          {
            value: "lock" as RowActionValue,
            label: "Bloquear edição",
            icon: LuLock,
          },
        ]
      : []),
    ...(canManage && evaluations.some((evaluation) => !!evaluation.lockedAt)
      ? [
          {
            value: "unlock" as RowActionValue,
            label: "Desbloquear edição",
            icon: LuLockOpen,
          },
        ]
      : []),
    ...(canManage && evaluations.length > 0
      ? [
          {
            value: "no-show" as RowActionValue,
            label: "Marcar grupo como não compareceu",
            icon: LuUserX,
            variant: "danger" as const,
          },
        ]
      : []),
  ];

  const rowActions = [
    ...(myStatus && VIEWABLE_STATUSES.includes(myStatus)
      ? [
          {
            value: "view" as RowActionValue,
            label: "Ver detalhes",
            icon: LuEye,
          },
        ]
      : []),
    ...buildManageActions(openEvaluations),
  ];

  const runOnOpenEvaluations = async (
    action: "lock" | "unlock" | "no-show",
    evaluations: LiveEvaluationSummary[] = openEvaluations,
  ) => {
    const targets = evaluations.filter((evaluation) =>
      action === "lock"
        ? !evaluation.lockedAt
        : action === "unlock"
          ? !!evaluation.lockedAt
          : true,
    );
    const results = await Promise.allSettled(
      targets.map((evaluation) =>
        manageEvaluation({
          action,
          evaluationId: evaluation.id,
          eventId: evaluation.eventId ?? fa.formAssignment.eventId,
          projectId: evaluation.projectId,
        }),
      ),
    );
    const failed = results.filter(
      (result): result is PromiseRejectedResult => result.status === "rejected",
    );
    if (failed.length === 0) {
      requestToastService.success(
        action === "lock"
          ? "Edição bloqueada."
          : action === "unlock"
            ? "Edição desbloqueada."
            : "Marcado como não compareceu.",
      );
      return;
    }
    requestToastService.error(
      stripApiErrorPrefix(getRequestErrorMessage(failed[0].reason)) ||
        `Não foi possível concluir a ação em ${failed.length} ${failed.length === 1 ? "avaliação" : "avaliações"}.`,
    );
  };

  const handleRowAction = (value: RowActionValue) => {
    if (value === "evaluate" && currentUserEvaluationId) {
      navigateToMakeEvaluation(currentUserEvaluationId);
      return;
    }
    if (value === "view" && currentUserEvaluationId) {
      navigateToViewEvaluation(currentUserEvaluationId);
      return;
    }
    if (value === "lock" || value === "unlock" || value === "no-show") {
      void runOnOpenEvaluations(value);
    }
  };

  return (
    <div
      className={clsx(
        styles.row,
        compact && styles.compact,
        flat && styles.flat,
      )}
    >
      <div className={styles.info}>
        <span
          className={clsx(styles.formIcon, compact && styles.formIconCompact)}
          aria-hidden="true"
        >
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
              onClick={toggleExpanded}
            >
              {showProgress ? (
                <>
                  {completedCount}/{totalCount}{" "}
                  {compact
                    ? "concluídas"
                    : totalCount === 1
                      ? "avaliação concluída"
                      : "avaliações concluídas"}
                </>
              ) : (
                `${totalCount} ${totalCount === 1 ? "avaliador" : "avaliadores"}`
              )}
              <LuChevronDown
                size={14}
                className={clsx(
                  styles.toggleChevron,
                  expanded && styles.toggleChevronOpen,
                )}
              />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        {!compact && lastUpdatedAt && fa.aggregateStatus !== "overdue" && (
          <span className={styles.time}>{activityLabel(lastUpdatedAt)}</span>
        )}
        <span
          className={styles.statusBadge}
          style={{ color: statusColor?.text, background: statusColor?.bg }}
        >
          {fa.aggregateStatus === "overdue"
            ? overdueLabel(dueAt)
            : STATUS_LABELS[fa.aggregateStatus]}
        </span>
        {primaryAction && (
          <Button
            scheme="primary"
            variant={primaryAction.value === "view" ? "outline" : "filled"}
            size={compact ? "xs" : "md"}
            disabled={primaryAction.disabled}
            onClick={() => handleRowAction(primaryAction.value)}
          >
            {primaryAction.label}
          </Button>
        )}
        {!compact && rowActions.length > 0 && (
          <ActionDropdown
            iconOnly
            buttonVariant="ghost"
            buttonScheme="neutral"
            showChevron={false}
            ariaLabel="Mais ações da avaliação"
            disabled={isManaging}
            actions={rowActions}
            onSelect={handleRowAction}
            dropdownMaxWidth={400}
          />
        )}
      </div>

      {expanded && (
        <ul className={styles.evaluatorList}>
          {fa.evaluators.map(({ evaluator, evaluation }) => {
            const rowStatus = evaluation?.status ?? "scheduled";
            const rowColor = evaluationStatusColors[rowStatus];
            const isOpen =
              !!evaluation && OPEN_STATUSES.includes(evaluation.status);
            const manageActions = buildManageActions(
              isOpen ? [evaluation] : [],
            );
            // Gestor abre a avaliação de outro avaliador (somente leitura); a própria é aberta pelo botão principal.
            const canViewRow =
              canManage &&
              evaluator.userId !== currentUserId &&
              !!evaluation &&
              VIEWABLE_STATUSES.includes(evaluation.status);
            return (
              <li key={evaluator.userId} className={styles.evaluatorRow}>
                <ProfileAvatar
                  avatarImage={evaluator.avatarUrl}
                  size={compact ? 28 : 34}
                />
                <span className={styles.evaluatorName}>
                  {evaluator.name}
                  {evaluator.userId === currentUserId && " (você)"}
                </span>
                {evaluation?.lockedAt && isOpen && (
                  <LuLock
                    size={13}
                    className={styles.lockedIcon}
                    aria-label="Edição bloqueada"
                  />
                )}
                {!compact &&
                  evaluation?.updatedAt &&
                  rowStatus !== "overdue" && (
                    <span className={styles.time}>
                      {activityLabel(evaluation.updatedAt)}
                    </span>
                  )}
                <span
                  className={styles.statusBadge}
                  style={{ color: rowColor?.text, background: rowColor?.bg }}
                >
                  {rowStatus === "completed" && evaluation?.startedLate
                    ? "Concluída com atraso"
                    : rowStatus === "overdue"
                      ? overdueLabel(dueAt)
                      : STATUS_LABELS[rowStatus]}
                </span>
                {canViewRow && (
                  <Button
                    scheme="neutral"
                    variant="outline"
                    size="xs"
                    onClick={() => navigateToViewEvaluation(evaluation.id)}
                  >
                    Ver
                  </Button>
                )}
                {!compact && manageActions.length > 0 && (
                  <ActionDropdown
                    iconOnly
                    buttonVariant="ghost"
                    buttonScheme="neutral"
                    showChevron={false}
                    ariaLabel={`Ações da avaliação de ${evaluator.name}`}
                    disabled={isManaging}
                    actions={manageActions}
                    onSelect={(value) =>
                      void runOnOpenEvaluations(
                        value as "lock" | "unlock" | "no-show",
                        evaluation ? [evaluation] : [],
                      )
                    }
                    dropdownMaxWidth={400}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default EvaluationListItem;
