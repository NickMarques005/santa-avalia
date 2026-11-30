import { LuCopy, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventProject } from "@/features/projects/services/useCreateEventProject.api";
import { useDeleteEventProject } from "@/features/projects/services/useDeleteEventProject.api";
import { useCreateEventDiscipline } from "@/features/disciplines/services/useCreateEventDiscipline.api";
import { useDeleteEventDiscipline } from "@/features/disciplines/services/useDeleteEventDiscipline.api";
import { useDuplicateEventForm } from "@/features/form/services/useDuplicateEventForm.api";
import { useDeleteEventForm } from "@/features/form/services/useDeleteEventForm.api";
import type { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { UnifiedResourceEntry } from "../services/useListEventResources.api";

export interface UseOverviewResourceActionsParams {
  eventId: string | null;
  // Linha exibida (ResourceOverviewItem) é um resumo — duplicar
  // projeto/disciplina precisa de campos que não sobrevivem ao mapeamento
  // (groupMembers/disciplineIds/academicResponsibles), por isso os handlers
  // resolvem o item bruto (o mesmo que veio de GET .../resources) por id.
  resolveEntry: (id: string) => UnifiedResourceEntry | undefined;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Ações reais da tabela/grid unificada — delega pra mutation de cada
// domínio conforme `item.kind` (projeto/disciplina/form). Duplicar
// projeto/disciplina não tem endpoint dedicado (mesmo padrão já usado em
// useEventProjectActions/useEventDisciplineActions: "criar novo com os
// mesmos campos"); formulário TEM endpoint real de duplicação.
export function useOverviewResourceActions({ eventId, resolveEntry }: UseOverviewResourceActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const createProjectMutation = useCreateEventProject();
  const deleteProjectMutation = useDeleteEventProject();
  const createDisciplineMutation = useCreateEventDiscipline();
  const deleteDisciplineMutation = useDeleteEventDiscipline();
  const duplicateFormMutation = useDuplicateEventForm();
  const deleteFormMutation = useDeleteEventForm();

  const deleteOne = (item: ResourceOverviewItem): Promise<void> => {
    if (!eventId) return Promise.resolve();
    if (item.kind === "project") return deleteProjectMutation.mutateAsync({ eventId, projectId: item.id }).then(() => undefined);
    if (item.kind === "discipline") return deleteDisciplineMutation.mutateAsync({ eventId, disciplineId: item.id }).then(() => undefined);
    if (item.kind === "form") return deleteFormMutation.mutateAsync({ eventId, formId: item.id }).then(() => undefined);
    return Promise.resolve();
  };

  const handleDeleteItem = (item: ResourceOverviewItem) => {
    if (!eventId) return;
    if (item.deleteBlockedReason) return error(item.deleteBlockedReason);

    confirmAndRun(
      async () => {
        try {
          await deleteOne(item);
          success(`${item.name} foi removido do evento`, "Recurso excluído com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível excluir o recurso."));
        }
      },
      {
        title: "Excluir recurso?",
        description: `Tem certeza que deseja excluir ${item.name}? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuTrash2,
      },
    );
  };

  // Sem endpoint de bulk-delete unificado (projeto/form não têm bulk-delete
  // no backend, disciplina tem mas não é usado aqui pra manter 1 fluxo só) —
  // 1 chamada por item via Promise.allSettled, mesmo padrão de
  // handleDeleteManyProjects/handleDeleteManyDisciplines, agora misturando
  // os 3 tipos numa seleção só.
  const handleDeleteMany = (allItems: ResourceOverviewItem[]) => {
    if (!eventId || allItems.length === 0) return Promise.resolve(undefined);

    // Projeto publicado/com avaliação iniciada e formulário ligado a projeto publicado não podem ser
    // excluídos (backend recusa): ficam de fora da leva, e o aviso diz quais e por quê.
    const blocked = allItems.filter((item) => item.deleteBlockedReason);
    const items = allItems.filter((item) => !item.deleteBlockedReason);
    const blockedMessage =
      blocked.length === 1
        ? `${blocked[0].name} não foi excluído. ${blocked[0].deleteBlockedReason}`
        : `${blocked.length} recursos protegidos não foram excluídos: ${blocked.map((item) => item.name).join(", ")}. Veja o motivo no menu de cada um.`;
    if (items.length === 0) {
      error(blockedMessage);
      return Promise.resolve(undefined);
    }

    return confirmAndRun(
      async () => {
        if (blocked.length > 0) error(blockedMessage);

        const results = await Promise.allSettled(
          items.map((item) => deleteOne(item).then(() => item.id)),
        );

        const succeededIds = results
          .filter((r): r is PromiseFulfilledResult<string> => r.status === "fulfilled")
          .map((r) => r.value);
        const failedCount = results.length - succeededIds.length;

        if (succeededIds.length > 0) {
          success(
            succeededIds.length === 1
              ? "1 recurso foi removido do evento"
              : `${succeededIds.length} recursos foram removidos do evento`,
            "Recursos excluídos com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === 1
              ? "1 recurso não pôde ser excluído."
              : `${failedCount} recursos não puderam ser excluídos.`,
          );
        }

        return succeededIds;
      },
      {
        title: "Excluir recursos selecionados?",
        description: `Tem certeza que deseja excluir ${items.length} recurso${
          items.length === 1 ? "" : "s"
        }? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuTrash2,
      },
    );
  };

  const handleDuplicateItem = (item: ResourceOverviewItem) => {
    if (!eventId) return;
    const entry = resolveEntry(item.id);
    if (!entry || entry.kind === "evaluation" || entry.kind === "report") return;

    confirmAndRun(
      async () => {
        try {
          if (entry.kind === "project") {
            await createProjectMutation.mutateAsync({
              eventId,
              payload: {
                name: `${entry.item.name} (cópia)`,
                description: entry.item.description ?? undefined,
                groupMembers: entry.item.groupMembers,
                disciplineIds: entry.item.disciplineIds,
              },
            });
          } else if (entry.kind === "discipline") {
            await createDisciplineMutation.mutateAsync({
              eventId,
              payload: {
                name: `${entry.item.name} (cópia)`,
                description: entry.item.description,
                academicResponsibles: entry.item.academicResponsibles,
              },
            });
          } else {
            await duplicateFormMutation.mutateAsync({ eventId, formId: entry.item.id });
          }
          success(`${item.name} (cópia) foi criado`, "Recurso duplicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar o recurso."));
        }
      },
      {
        title: "Duplicar recurso?",
        description: `Uma cópia de "${item.name}" será criada com os mesmos dados.`,
        confirmText: "Duplicar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuCopy,
      },
    );
  };

  return {
    handleDeleteItem,
    handleDeleteMany,
    handleDuplicateItem,
    confirmationProps,
    isMutating:
      createProjectMutation.isPending ||
      deleteProjectMutation.isPending ||
      createDisciplineMutation.isPending ||
      deleteDisciplineMutation.isPending ||
      duplicateFormMutation.isPending ||
      deleteFormMutation.isPending,
  };
}

export default useOverviewResourceActions;
