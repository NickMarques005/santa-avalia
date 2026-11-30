import { useMemo, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useCreateFormAssignment } from "@/features/form/services/form-assignment/useCreateFormAssignment.api";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseLinkProjectFormsBehaviorParams {
  eventId: string | null;
  project: EditProjectItem | null;
  onDone: () => void;
}

// "Vincular Formulário" (lado Projeto) — lista todos os forms do evento,
// draft ou published (com busca server-side), marcando como já vinculado
// (travado) só quem já está em project.formIds — regra de negócio permite
// vincular um form a vários projetos, só não permite vincular 2x ao mesmo
// projeto. Publicar o form continua exigido só na hora de publicar o
// projeto/evento, não na hora de vincular. Mesmo espírito de
// useAlterFormLinkedProjectsBehavior (lado Form): nunca remove candidato da
// lista, só desabilita. Painel inteiro fica desabilitado se
// project.isPublished (gate client-side, RDN FormAssignment seção 4).
export function useLinkProjectFormsBehavior({
  eventId,
  project,
  onDone,
}: UseLinkProjectFormsBehaviorParams) {
  const { success, error } = useRequestToast();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const formSearch = useSearchInput({ debounceMs: 300 });

  const formsQuery = useListEventForms({
    eventId,
    status: "all",
    search: formSearch.debouncedSearch || undefined,
    limit: 200,
  });
  const availableForms = useMemo(
    () => formsQuery.data?.data ?? [],
    [formsQuery.data],
  );
  const alreadyLinkedIds = useMemo(() => {
    if (!project) return new Set<string>();
    return new Set(
      availableForms
        .filter((f) => project.formIds?.includes(f.id))
        .map((f) => f.id),
    );
  }, [availableForms, project]);

  const toggle = (formId: string) => {
    if (alreadyLinkedIds.has(formId)) return;
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(formId)) next.delete(formId);
      else next.add(formId);
      return next;
    });
  };

  const reset = () => {
    setSelectedIds(new Set());
    formSearch.clearSearch();
  };

  const createMutation = useCreateFormAssignment();

  const submit = async () => {
    if (!eventId || !project || selectedIds.size === 0) {
      onDone();
      return;
    }

    const results = await Promise.allSettled(
      Array.from(selectedIds).map((formId) =>
        createMutation.mutateAsync({
          eventId,
          projectId: project.id,
          payload: { formId },
        }),
      ),
    );

    const succeededCount = results.filter((r) => r.status === "fulfilled").length;
    const failedCount = results.length - succeededCount;

    if (succeededCount > 0) {
      success(
        succeededCount === 1
          ? `1 formulário foi vinculado a ${project.name}`
          : `${succeededCount} formulários foram vinculados a ${project.name}`,
        "Formulários vinculados com sucesso",
      );
    }
    if (failedCount > 0) {
      const firstRejected = results.find(
        (r): r is PromiseRejectedResult => r.status === "rejected",
      );
      error(
        extractErrorMessage(
          firstRejected?.reason,
          failedCount === 1
            ? "1 vínculo não pôde ser criado."
            : `${failedCount} vínculos não puderam ser criados.`,
        ),
      );
    }

    reset();
    onDone();
  };

  return {
    availableForms,
    alreadyLinkedIds,
    isLoadingForms: formsQuery.isLoading,
    selectedIds,
    toggle,
    submit,
    isSubmitting: createMutation.isPending,
    reset,
    isPublished: project?.isPublished ?? false,
    search: formSearch.search,
    onSearchChange: formSearch.onSearchChange,
  };
}

export default useLinkProjectFormsBehavior;
