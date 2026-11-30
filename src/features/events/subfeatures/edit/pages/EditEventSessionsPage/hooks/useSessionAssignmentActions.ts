import { useEffect, useState } from "react";
import { LuArrowRightLeft } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useAssignFormAssignmentsToSession } from "@/features/events/services/session/useAssignFormAssignmentsToSession.api";
import { useUnassignFormAssignmentFromSession } from "@/features/events/services/session/useUnassignFormAssignmentFromSession.api";
import { getEvaluatorsOutsideWindow } from "@/features/events/helpers/session/evaluatorScheduleConsistency.helper";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";

export interface UseSessionAssignmentActionsParams {
  eventId: string | null;
  assignments: SessionFormAssignmentItem[];
  // Usado só pra checar, ao mover um vínculo pra uma sessão, se algum
  // avaliador já tem scheduledAt fora da janela dela (ver
  // evaluatorScheduleConsistency.helper.ts) — avisa e pede confirmação,
  // não bloqueia (decisão de produto: horário sempre editável, mesmo
  // incompatível, corrigido depois).
  sessions: EventSession[];
}

// Ponto único de designação de sessão — usado tanto pelo onDragEnd do board
// (SessionsDndProvider) quanto pelo controle inline "Mover para sessão" do
// modo lista, para garantir a mesma checagem de conflito e o mesmo aviso de
// confirmação nos dois modos (RDN — ver progress/RDN-3H-event-sessions.md
// §5). O atalho "designar projeto inteiro" também passa por aqui, com todos
// os formAssignmentIds do projeto de uma vez (1 chamada em lote).
export function useSessionAssignmentActions({
  eventId,
  assignments,
  sessions,
}: UseSessionAssignmentActionsParams) {
  const assignMutation = useAssignFormAssignmentsToSession();
  const unassignMutation = useUnassignFormAssignmentFromSession();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  // formAssignmentId -> sessão-alvo que ainda não foi confirmada (mutation
  // em voo ou aguardando o diálogo de conflito) — alimenta a cópia local
  // otimista (isPending) mostrada na sessão-alvo antes da API responder.
  // Nunca reflete estado real. Só é limpa na hora em cancelamento/erro (nada
  // mudou de fato, reverte na hora); num sucesso, quem limpa é o efeito de
  // reconciliação abaixo — assim a troca fantasma→card real fica instantânea,
  // sem o gap que existiria se limpássemos já no settle do mutateAsync (a
  // invalidação/refetch do React Query não é síncrona com isso).
  const [pendingMoves, setPendingMoves] = useState<Map<string, string>>(new Map());

  const clearPendingMoves = (formAssignmentIds: string[]) => {
    setPendingMoves((prev) => {
      if (prev.size === 0) return prev;
      const next = new Map(prev);
      let changed = false;
      formAssignmentIds.forEach((id) => {
        if (next.delete(id)) changed = true;
      });
      return changed ? next : prev;
    });
  };

  useEffect(() => {
    if (pendingMoves.size === 0) return;
    setPendingMoves((prev) => {
      if (prev.size === 0) return prev;
      let changed = false;
      const next = new Map(prev);
      for (const [assignmentId, targetSessionId] of prev) {
        const item = assignments.find((a) => a.assignmentId === assignmentId);
        if (item?.currentSessionId === targetSessionId) {
          next.delete(assignmentId);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [assignments, pendingMoves]);

  const moveFormAssignmentsToSession = async (
    formAssignmentIds: string[],
    targetSessionId: string,
  ) => {
    if (!eventId || formAssignmentIds.length === 0) return;

    setPendingMoves((prev) => {
      const next = new Map(prev);
      formAssignmentIds.forEach((id) => next.set(id, targetSessionId));
      return next;
    });

    const doAssign = async () => {
      await assignMutation.mutateAsync({ eventId, sessionId: targetSessionId, formAssignmentIds });
      return true as const;
    };

    try {
      const conflicting = assignments.filter(
        (a) =>
          formAssignmentIds.includes(a.assignmentId) &&
          a.currentSessionId &&
          a.currentSessionId !== targetSessionId,
      );

      const targetSession = sessions.find((s) => s.id === targetSessionId) ?? null;
      const scheduleConflicting = targetSession
        ? assignments.filter(
            (a) =>
              formAssignmentIds.includes(a.assignmentId) &&
              getEvaluatorsOutsideWindow(a.gradedEvaluators, targetSession).length > 0,
          )
        : [];

      if (conflicting.length === 0 && scheduleConflicting.length === 0) {
        await doAssign();
        return;
      }

      const descriptionParts: string[] = [];
      if (conflicting.length > 0) {
        descriptionParts.push(
          conflicting.length === 1
            ? "Este vínculo já está designado para outra sessão — mover vai substituir a designação atual."
            : `${conflicting.length} de ${formAssignmentIds.length} vínculos já estão designados a outra sessão — mover vai substituir a designação atual de cada um.`,
        );
      }
      if (scheduleConflicting.length > 0) {
        descriptionParts.push(
          scheduleConflicting.length === 1
            ? "1 vínculo tem avaliador com horário fora da janela desta sessão — o horário vai continuar assim, precisando de ajuste depois."
            : `${scheduleConflicting.length} vínculos têm avaliador com horário fora da janela desta sessão — os horários vão continuar assim, precisando de ajuste depois.`,
        );
      }

      const confirmed = await confirmAndRun(doAssign, {
        title: "Mover designação de sessão?",
        description: descriptionParts.join(" "),
        danger: true,
        confirmText: "Mover",
        cancelText: "Cancelar",
        icon: LuArrowRightLeft,
      });

      if (!confirmed) {
        clearPendingMoves(formAssignmentIds);
      }
    } catch (error) {
      clearPendingMoves(formAssignmentIds);
      throw error;
    }
  };

  const unassignFormAssignment = async (sessionId: string, formAssignmentId: string) => {
    if (!eventId) return;
    await unassignMutation.mutateAsync({ eventId, sessionId, formAssignmentId });
  };

  return {
    moveFormAssignmentsToSession,
    unassignFormAssignment,
    // Exposto pra quem precisa de confirmação fora do fluxo de mover (ex:
    // "remover todos os formulários de um projeto nesta sessão", em
    // EditEventSessionsPage) reaproveitar o mesmo diálogo/estado em vez de
    // duplicar o hook.
    confirmAndRun,
    confirmationProps,
    isMoving: assignMutation.isPending,
    isUnassigning: unassignMutation.isPending,
    pendingMoves,
  };
}

export default useSessionAssignmentActions;
