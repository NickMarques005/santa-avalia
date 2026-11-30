import { LuCopy, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventDiscipline } from "@/features/disciplines/services/useCreateEventDiscipline.api";
import { useDeleteEventDiscipline } from "@/features/disciplines/services/useDeleteEventDiscipline.api";
import { useApplyDisciplineTemplate } from "@/features/disciplines/services/useApplyDisciplineTemplate.api";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

export interface UseEventDisciplineActionsParams {
  eventId: string | null;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Ações da lista de disciplinas (editar abre o painel de criação/edição
// direto via contexto, não passa por aqui). Duplicar não tem endpoint
// dedicado — vira "criar nova disciplina com os mesmos campos", diferente de
// "salvar como template" (ação própria, ligada no sidebar de templates).
export function useEventDisciplineActions({ eventId }: UseEventDisciplineActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const createMutation = useCreateEventDiscipline();
  const deleteMutation = useDeleteEventDiscipline();
  const applyTemplateMutation = useApplyDisciplineTemplate();

  const handleDuplicateDiscipline = (discipline: EditDisciplineItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await createMutation.mutateAsync({
            eventId,
            payload: {
              name: `${discipline.name} (cópia)`,
              description: discipline.description,
              academicResponsibles: discipline.academicResponsibles,
            },
          });
          success(`${discipline.name} (cópia) foi criada`, "Disciplina duplicada com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar a disciplina."));
        }
      },
      {
        title: "Duplicar disciplina?",
        description: `Uma cópia de "${discipline.name}" será criada com os mesmos dados.`,
        confirmText: "Duplicar",
        cancelText: "Cancelar",
        icon: LuCopy,
      },
    );
  };

  const handleDeleteDiscipline = (discipline: EditDisciplineItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, disciplineId: discipline.id });
          success(`${discipline.name} foi removida do evento`, "Disciplina excluída com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível excluir a disciplina."));
        }
      },
      {
        title: "Excluir disciplina?",
        description: `Tem certeza que deseja excluir ${discipline.name}? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
      },
    );
  };

  // Sem endpoint de bulk-delete no backend ainda — chama o delete singular em
  // loop via Promise.allSettled (não aborta as demais se uma falhar).
  // Devolve os ids que tiveram sucesso, pra quem chamou limpar a seleção
  // certa (os que falharam continuam selecionados/na tabela).
  const handleDeleteManyDisciplines = (disciplines: EditDisciplineItem[]) => {
    if (!eventId || disciplines.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        const results = await Promise.allSettled(
          disciplines.map((d) =>
            deleteMutation.mutateAsync({ eventId, disciplineId: d.id }).then(() => d.id),
          ),
        );

        const succeededIds = results
          .filter((r): r is PromiseFulfilledResult<string> => r.status === "fulfilled")
          .map((r) => r.value);
        const failedCount = results.length - succeededIds.length;

        if (succeededIds.length > 0) {
          success(
            succeededIds.length === 1
              ? "1 disciplina foi removida do evento"
              : `${succeededIds.length} disciplinas foram removidas do evento`,
            "Disciplinas excluídas com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === 1
              ? "1 disciplina não pôde ser excluída."
              : `${failedCount} disciplinas não puderam ser excluídas.`,
          );
        }

        return succeededIds;
      },
      {
        title: "Excluir disciplinas selecionadas?",
        description: `Tem certeza que deseja excluir ${disciplines.length} disciplina${
          disciplines.length === 1 ? "" : "s"
        }? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuTrash2,
      },
    );
  };

  const handleApplyTemplate = async (template: TemplateDiscipline) => {
    if (!eventId) return;
    try {
      await applyTemplateMutation.mutateAsync({ eventId, templateId: template.id });
      success(`A disciplina foi criada a partir do template "${template.name}"`, "Disciplina criada com sucesso");
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível aplicar o template."));
    }
  };

  return {
    handleDuplicateDiscipline,
    handleDeleteDiscipline,
    handleDeleteManyDisciplines,
    handleApplyTemplate,
    confirmationProps,
    isMutating:
      createMutation.isPending || deleteMutation.isPending || applyTemplateMutation.isPending,
  };
}

export default useEventDisciplineActions;
