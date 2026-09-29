import { useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateFormAssignmentsBulk } from "@/features/form/services/form-assignment/useCreateFormAssignmentsBulk.api";
import type { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";
import type { EventMember } from "@/features/events/types/event.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface PendingFormAssignmentPair {
  key: string;
  projectId: string;
  projectName: string;
  formId: string;
  formTitle: string;
  accessMode: "restricted" | "open";
  relativeWeight: string;
  evaluators: Map<string, FormAssignedEvaluator>;
}

export interface UseAddFormAssignmentsBehaviorParams {
  eventId: string | null;
  onDone: () => void;
}

// Cria N pares projeto×formulário de uma vez (floating panel "Adicionar
// Vinculação" da página /vinculos) — os pares ficam só em estado local
// (staging) até "Criar N vínculos", que dispara 1 chamada em lote via
// useCreateFormAssignmentsBulk (endpoint dedicado, nunca N POST soltos).
export function useAddFormAssignmentsBehavior({
  eventId,
  onDone,
}: UseAddFormAssignmentsBehaviorParams) {
  const { success, error } = useRequestToast();
  const [pendingPairs, setPendingPairs] = useState<PendingFormAssignmentPair[]>([]);
  const createBulkMutation = useCreateFormAssignmentsBulk();

  // Produto cartesiano projetos×formulários selecionados nos ComboBox —
  // pares já staged (mesma chave projectId:formId) são ignorados, não
  // duplicam.
  const addPairs = (
    projects: { id: string; name: string }[],
    forms: { id: string; title: string }[],
  ) => {
    setPendingPairs((prev) => {
      const existingKeys = new Set(prev.map((p) => p.key));
      const additions: PendingFormAssignmentPair[] = [];
      for (const project of projects) {
        for (const form of forms) {
          const key = `${project.id}:${form.id}`;
          if (existingKeys.has(key)) continue;
          existingKeys.add(key);
          additions.push({
            key,
            projectId: project.id,
            projectName: project.name,
            formId: form.id,
            formTitle: form.title,
            accessMode: "restricted",
            relativeWeight: "",
            evaluators: new Map(),
          });
        }
      }
      return [...prev, ...additions];
    });
  };

  const removePair = (key: string) =>
    setPendingPairs((prev) => prev.filter((p) => p.key !== key));

  const setPairAccessMode = (key: string, accessMode: "restricted" | "open") =>
    setPendingPairs((prev) => prev.map((p) => (p.key === key ? { ...p, accessMode } : p)));

  const setPairRelativeWeight = (key: string, relativeWeight: string) =>
    setPendingPairs((prev) => prev.map((p) => (p.key === key ? { ...p, relativeWeight } : p)));

  const addEvaluatorToPair = (key: string, member: EventMember) =>
    setPendingPairs((prev) =>
      prev.map((p) => {
        if (p.key !== key) return p;
        const next = new Map(p.evaluators);
        next.set(member.id, {
          userId: member.id,
          name: member.name,
          avatarUrl: member.avatar,
          role: member.role ?? "avaliador",
          scheduledAt: null,
        });
        return { ...p, evaluators: next };
      }),
    );

  const removeEvaluatorFromPair = (key: string, userId: string) =>
    setPendingPairs((prev) =>
      prev.map((p) => {
        if (p.key !== key) return p;
        const next = new Map(p.evaluators);
        next.delete(userId);
        return { ...p, evaluators: next };
      }),
    );

  const reset = () => setPendingPairs([]);

  const submit = async () => {
    if (!eventId || pendingPairs.length === 0) return;

    try {
      const response = await createBulkMutation.mutateAsync({
        eventId,
        items: pendingPairs.map((p) => ({
          projectId: p.projectId,
          formId: p.formId,
          accessMode: p.accessMode,
          relativeWeight: p.relativeWeight.trim() === "" ? null : Number(p.relativeWeight),
          gradedEvaluators: Array.from(p.evaluators.values()).map((e) => ({
            userId: e.userId,
            scheduledAt: e.scheduledAt,
          })),
        })),
      });

      const result = response?.data;
      const createdCount = result?.createdCount ?? pendingPairs.length;
      const failedCount = result?.failed?.length ?? 0;

      success(
        createdCount === 1 ? "1 vínculo criado." : `${createdCount} vínculos criados.`,
        "Vínculos criados com sucesso",
      );
      if (failedCount > 0) {
        error(
          failedCount === 1
            ? "1 vínculo não pôde ser criado."
            : `${failedCount} vínculos não puderam ser criados.`,
        );
      }
      reset();
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar os vínculos."));
    }
  };

  return {
    pendingPairs,
    addPairs,
    removePair,
    setPairAccessMode,
    setPairRelativeWeight,
    addEvaluatorToPair,
    removeEvaluatorFromPair,
    submit,
    isSubmitting: createBulkMutation.isPending,
    reset,
  };
}

export default useAddFormAssignmentsBehavior;
