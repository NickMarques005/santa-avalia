import { useEffect, useState } from "react";
import { format, parseISO, isValid } from "date-fns";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateFormAssignment } from "@/features/form/services/form-assignment/useUpdateFormAssignment.api";
import type { FormAssignment } from "@/shared/types/form/form-assignment.types";
import type { FormAssignedEvaluator } from "@/shared/types/form/form-assigned-evaluator.types";
import type { EventMember } from "@/shared/types/event/event.types";
import type { EventSession } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import type { EventPeriod } from "@/shared/types/common/period/period.types";
import { DEFAULT_OPEN_EVALUATORS_LIMIT } from "@/features/form/constants/openEvaluatorsLimit.constants";
import { getEvaluatorsOutsideWindow } from "@/features/events/helpers/session/evaluatorScheduleConsistency.helper";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

function splitIso(iso?: string | null): { date: string; time: string } {
  if (!iso) return { date: "", time: "" };
  try {
    const d = parseISO(iso);
    if (!isValid(d)) return { date: "", time: "" };
    return { date: format(d, "yyyy-MM-dd"), time: format(d, "HH:mm") };
  } catch {
    return { date: "", time: "" };
  }
}

function combineIso(date: string, time: string): string | null {
  if (!date) return null;
  const timePart = time || "00:00";
  const combined = new Date(`${date}T${timePart}:00`);
  return isValid(combined) ? combined.toISOString() : null;
}

export interface UseEditFormAssignmentBehaviorParams {
  eventId: string | null;
  projectId: string | null;
  assignment: FormAssignment | null;
  isPublished: boolean;
  // Evento encerrado/cancelado: o backend recusa qualquer edição de vínculo de projeto publicado.
  isEventClosed?: boolean;
  onDone: () => void;
  // Sessão à qual este vínculo já está designado (se houver) e período do
  // evento — usados só pra validar o scheduledAt de cada avaliador (ver
  // evaluatorScheduleConsistency.helper.ts). Sem sessão, cai pro período.
  session?: EventSession | null;
  period?: EventPeriod | null;
}

// Edição de 1 FormAssignment já existente — accessMode/relativeWeight/
// gradedEvaluators (com scheduledAt individual por avaliador). Com o projeto
// publicado só o peso relativo fica travado (estrutura da nota); horário,
// avaliadores e modo seguem editáveis enquanto o evento não encerrou. O
// backend decide de verdade (409/400); os gates daqui só evitam a chamada.
export function useEditFormAssignmentBehavior({
  eventId,
  projectId,
  assignment,
  isPublished,
  isEventClosed = false,
  onDone,
  session = null,
  period = null,
}: UseEditFormAssignmentBehaviorParams) {
  const { success, error } = useRequestToast();

  const [accessMode, setAccessMode] = useState<"restricted" | "open">(
    assignment?.accessMode ?? "restricted",
  );
  const [openEvaluatorsLimit, setOpenEvaluatorsLimit] = useState<string>(
    String(assignment?.openEvaluatorsLimit ?? DEFAULT_OPEN_EVALUATORS_LIMIT),
  );
  const [restrictedToSessionPeriod, setRestrictedToSessionPeriod] = useState<boolean>(
    assignment?.restrictedToSessionPeriod ?? true,
  );
  const [relativeWeight, setRelativeWeight] = useState<string>(
    assignment?.relativeWeight != null ? String(assignment.relativeWeight) : "",
  );
  const [evaluators, setEvaluators] = useState<Map<string, FormAssignedEvaluator>>(
    () => new Map((assignment?.gradedEvaluators ?? []).map((e) => [e.userId, e])),
  );

  // Snapshot do estado original do assignment, usado só para detectar se
  // houve alguma alteração de fato (isDirty) — Salvar deve ficar bloqueado
  // até o usuário mudar algo, mesmo quando o modo "aberto" não teria mais
  // nenhuma outra validação bloqueando o botão.
  const [initialSnapshot, setInitialSnapshot] = useState(() => ({
    accessMode: assignment?.accessMode ?? "restricted",
    openEvaluatorsLimit: String(assignment?.openEvaluatorsLimit ?? DEFAULT_OPEN_EVALUATORS_LIMIT),
    restrictedToSessionPeriod: assignment?.restrictedToSessionPeriod ?? true,
    relativeWeight: assignment?.relativeWeight != null ? String(assignment.relativeWeight) : "",
    evaluators: new Map((assignment?.gradedEvaluators ?? []).map((e) => [e.userId, e])),
  }));

  // Ressincroniza se o assignment alvo mudar (troca de linha na
  // ProjectFormsSection sem fechar o painel entre uma e outra).
  useEffect(() => {
    const nextAccessMode = assignment?.accessMode ?? "restricted";
    const nextRestrictedToSessionPeriod = assignment?.restrictedToSessionPeriod ?? true;
    const nextOpenEvaluatorsLimit = String(assignment?.openEvaluatorsLimit ?? DEFAULT_OPEN_EVALUATORS_LIMIT);
    const nextRelativeWeight =
      assignment?.relativeWeight != null ? String(assignment.relativeWeight) : "";
    const nextEvaluators = new Map(
      (assignment?.gradedEvaluators ?? []).map((e) => [e.userId, e]),
    );

    setAccessMode(nextAccessMode);
    setOpenEvaluatorsLimit(nextOpenEvaluatorsLimit);
    setRestrictedToSessionPeriod(nextRestrictedToSessionPeriod);
    setRelativeWeight(nextRelativeWeight);
    setEvaluators(nextEvaluators);
    setInitialSnapshot({
      accessMode: nextAccessMode,
      openEvaluatorsLimit: nextOpenEvaluatorsLimit,
      restrictedToSessionPeriod: nextRestrictedToSessionPeriod,
      relativeWeight: nextRelativeWeight,
      evaluators: nextEvaluators,
    });
  }, [assignment]);

  // Adicionar vem da busca (EventMemberSearchField, já exclui quem já está
  // selecionado) — sempre adiciona, nunca alterna.
  const addEvaluator = (member: EventMember) => {
    setEvaluators((prev) => {
      const next = new Map(prev);
      next.set(member.id, {
        userId: member.id,
        name: member.name,
        avatarUrl: member.avatar,
        role: member.role ?? "avaliador",
        scheduledAt: null,
      });
      return next;
    });
  };

  const removeEvaluator = (userId: string) => {
    setEvaluators((prev) => {
      const next = new Map(prev);
      next.delete(userId);
      return next;
    });
  };

  const updateEvaluatorScheduledAt = (userId: string, date: string, time: string) => {
    setEvaluators((prev) => {
      const current = prev.get(userId);
      if (!current) return prev;
      const next = new Map(prev);
      next.set(userId, { ...current, scheduledAt: combineIso(date, time) });
      return next;
    });
  };

  const updateMutation = useUpdateFormAssignment();

  // Restrito sem avaliador nenhum = ninguém pode avaliar esse vínculo —
  // bloqueado no save, não só no publish (RDN FormAssignment).
  const isRestrictedWithoutEvaluators = accessMode === "restricted" && evaluators.size === 0;

  // Horário do avaliador fora da janela da sessão designada (ou fora do
  // período do evento, se ainda sem sessão) — bloqueado no save pelo mesmo
  // motivo do caso acima: um estado que não devia chegar ao backend.
  const scheduleIssues = getEvaluatorsOutsideWindow(
    Array.from(evaluators.values()),
    session,
    period,
    restrictedToSessionPeriod,
  );
  const isScheduleInconsistent = scheduleIssues.length > 0;

  // Limite só vale no modo aberto: inteiro de 1 a 100, e nunca abaixo de quem já está no vínculo.
  const limitNumber = Number(openEvaluatorsLimit);
  const isOpenLimitInvalid =
    accessMode === "open" &&
    (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100 || limitNumber < evaluators.size);

  const isDirty =
    accessMode !== initialSnapshot.accessMode ||
    (accessMode === "open" && openEvaluatorsLimit !== initialSnapshot.openEvaluatorsLimit) ||
    restrictedToSessionPeriod !== initialSnapshot.restrictedToSessionPeriod ||
    relativeWeight !== initialSnapshot.relativeWeight ||
    evaluators.size !== initialSnapshot.evaluators.size ||
    Array.from(evaluators.values()).some((e) => {
      const initial = initialSnapshot.evaluators.get(e.userId);
      return !initial || initial.scheduledAt !== e.scheduledAt;
    });

  const submit = async () => {
    if (!eventId || !projectId || !assignment || isEventClosed) return;
    if (isRestrictedWithoutEvaluators) {
      error("Modo restrito exige ao menos um avaliador designado.");
      return;
    }
    if (isOpenLimitInvalid) {
      error(
        evaluators.size > 0 && limitNumber < evaluators.size
          ? `O limite não pode ser menor que os ${evaluators.size} avaliadores já no vínculo.`
          : "Informe um limite de avaliadores entre 1 e 100.",
      );
      return;
    }
    if (isScheduleInconsistent) {
      error(
        session && restrictedToSessionPeriod
          ? `O horário de ${scheduleIssues[0].name} está fora da janela da sessão designada.`
          : `O horário de ${scheduleIssues[0].name} está fora do período do evento.`,
      );
      return;
    }

    try {
      await updateMutation.mutateAsync({
        eventId,
        projectId,
        formId: assignment.formId,
        assignmentId: assignment.id,
        payload: {
          accessMode,
          ...(accessMode === "open" ? { openEvaluatorsLimit: limitNumber } : {}),
          restrictedToSessionPeriod,
          // Publicado: o peso relativo nem vai no payload (o backend recusa mudança).
          ...(isPublished ? {} : { relativeWeight: relativeWeight.trim() === "" ? null : Number(relativeWeight) }),
          gradedEvaluators: Array.from(evaluators.values()).map((e) => ({
            userId: e.userId,
            scheduledAt: e.scheduledAt,
          })),
        },
      });
      success("As alterações na vinculação do formulário foram salvas", "Vinculação atualizada com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar a vinculação."));
    }
  };

  return {
    accessMode,
    setAccessMode,
    openEvaluatorsLimit,
    setOpenEvaluatorsLimit,
    isOpenLimitInvalid,
    restrictedToSessionPeriod,
    setRestrictedToSessionPeriod,
    relativeWeight,
    setRelativeWeight,
    evaluators,
    addEvaluator,
    removeEvaluator,
    updateEvaluatorScheduledAt,
    splitIso,
    submit,
    isSubmitting: updateMutation.isPending,
    isRestrictedWithoutEvaluators,
    scheduleIssues,
    isScheduleInconsistent,
    isDirty,
  };
}

export default useEditFormAssignmentBehavior;
