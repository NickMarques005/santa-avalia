import { useMemo, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useCreateFormAssignment } from "@/features/form/services/form-assignment/useCreateFormAssignment.api";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseAlterFormLinkedProjectsBehaviorParams {
  eventId: string | null;
  form: EditFormItem | null;
  onDone: () => void;
}

// "Alterar Vinculações" (lado Form) — só ADICIONA. Projetos já vinculados
// (project.formIds inclui este form) aparecem pré-marcados e não são
// desmarcáveis aqui; remover um vínculo específico é feito em
// ProjectFormsSection (detalhe do projeto), onde o FormAssignment já está
// carregado com seu id. Ver plano da Fase C, seção "Decisões de arquitetura
// para FormAssignment".
export function useAlterFormLinkedProjectsBehavior({
  eventId,
  form,
  onDone,
}: UseAlterFormLinkedProjectsBehaviorParams) {
  const { success, error } = useRequestToast();
  const [newlySelectedIds, setNewlySelectedIds] = useState<Set<string>>(new Set());

  const projectsQuery = useListEventProjects({ eventId, limit: 200 });
  const projects = useMemo(() => projectsQuery.data?.data ?? [], [projectsQuery.data]);

  const alreadyLinkedIds = useMemo(() => {
    if (!form) return new Set<string>();
    return new Set(projects.filter((p) => p.formIds?.includes(form.id)).map((p) => p.id));
  }, [projects, form]);

  const toggle = (projectId: string) => {
    if (alreadyLinkedIds.has(projectId)) return; // não desmarcável aqui
    setNewlySelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) next.delete(projectId);
      else next.add(projectId);
      return next;
    });
  };

  const reset = () => setNewlySelectedIds(new Set());

  // Gate client-side (RDN FormAssignment: criar exige Project.isPublished
  // === false) — o backend ainda não impõe isso de verdade, ver RDN de
  // backend seção 2. Só é uma dica de UX; erro real vem por toast em 4xx.
  const hasPublishedSelected = useMemo(
    () =>
      projects.some((p) => newlySelectedIds.has(p.id) && p.isPublished),
    [projects, newlySelectedIds],
  );

  const createMutation = useCreateFormAssignment();

  const submit = async () => {
    if (!eventId || !form || newlySelectedIds.size === 0) {
      onDone();
      return;
    }

    const results = await Promise.allSettled(
      Array.from(newlySelectedIds).map((projectId) =>
        createMutation.mutateAsync({
          eventId,
          projectId,
          formId: form.id,
          payload: { formId: form.id },
        }),
      ),
    );

    const succeededCount = results.filter((r) => r.status === "fulfilled").length;
    const failedCount = results.length - succeededCount;

    if (succeededCount > 0) {
      success(
        succeededCount === 1
          ? `${form.title} foi vinculado a 1 projeto`
          : `${form.title} foi vinculado a ${succeededCount} projetos`,
        "Formulário vinculado com sucesso",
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
    projects,
    isLoadingProjects: projectsQuery.isLoading,
    alreadyLinkedIds,
    newlySelectedIds,
    toggle,
    hasPublishedSelected,
    submit,
    isSubmitting: createMutation.isPending,
    reset,
  };
}

export default useAlterFormLinkedProjectsBehavior;
