import { LuUnlink } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDeleteFormAssignment } from "@/features/form/services/form-assignment/useDeleteFormAssignment.api";
import { useDeleteFormAssignmentsBulk } from "@/features/form/services/form-assignment/useDeleteFormAssignmentsBulk.api";
import { useEditFormAssignment } from "@/features/events/contexts/edit/EditFormAssignmentContext";
import type { FormAssignment } from "@/features/form/types/form-assignment.types";

export interface UseFormAssignmentActionsParams {
  eventId: string | null;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Editar/remover 1 FormAssignment já existente — gate client-side por
// isPublished em ambos (backend ainda não impõe essa trava de verdade pra
// FormAssignment, ver progress/RDN-3C-projects-formassignment-backend-requests.md
// seção 2 — gap crítico registrado).
export function useFormAssignmentActions({ eventId }: UseFormAssignmentActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const deleteMutation = useDeleteFormAssignment();
  const deleteManyMutation = useDeleteFormAssignmentsBulk();
  const { open: openEditAssignment } = useEditFormAssignment();

  const handleEdit = (assignment: FormAssignment, projectId: string, isPublished: boolean) => {
    if (isPublished) return;
    openEditAssignment(assignment, projectId, isPublished);
  };

  const handleRemove = (
    assignment: FormAssignment,
    projectId: string,
    isPublished: boolean,
    // Ex: navegar de volta pra listagem depois de remover na própria página
    // de detalhe do vínculo (EditProjectFormLinkDetailPage) — não roda se a
    // remoção falhar ou for cancelada na confirmação.
    onSuccess?: () => void,
  ) => {
    if (!eventId || isPublished) return;

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({
            eventId,
            projectId,
            formId: assignment.formId,
            assignmentId: assignment.id,
          });
          success("O formulário deixou de estar vinculado a este projeto", "Vínculo removido com sucesso");
          onSuccess?.();
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível remover o vínculo."));
        }
      },
      {
        title: "Remover vinculação?",
        description: "O formulário deixa de estar vinculado a este projeto.",
        confirmText: "Remover",
        cancelText: "Cancelar",
        danger: true,
        icon: LuUnlink,
      },
    );
  };

  // Remoção em massa — 1 DELETE em lote (ver
  // useDeleteFormAssignmentsBulk.api.ts / progress/RDN-3L-bulk-unlink-endpoints.md),
  // não mais N DELETE soltos em Promise.allSettled. Itens de projeto
  // publicado são descartados aqui também (mesmo gate client-side de
  // handleRemove acima — RDN FormAssignment seção 4). `formId` é opcional
  // e só usado quando a leva parte da tela de detalhe do Form (invalida a
  // listagem "Projetos vinculados" por formId).
  const handleRemoveMany = (
    items: { assignmentId: string; projectId: string; isPublished: boolean }[],
    formId?: string,
  ) => {
    const removable = items.filter((item) => !item.isPublished);
    if (!eventId || removable.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        const affectedProjectIds = Array.from(
          new Set(removable.map((item) => item.projectId)),
        );

        try {
          const response = await deleteManyMutation.mutateAsync({
            eventId,
            assignmentIds: removable.map((item) => item.assignmentId),
            affectedProjectIds,
            affectedFormId: formId,
          });
          const result = response?.data;
          const deletedCount = result?.deletedCount ?? removable.length;
          const failedCount = removable.length - deletedCount;

          success(
            deletedCount === 1
              ? "1 vínculo foi removido"
              : `${deletedCount} vínculos foram removidos`,
            "Vínculos removidos com sucesso",
          );
          if (failedCount > 0) {
            error(
              failedCount === 1
                ? "1 vínculo não pôde ser removido."
                : `${failedCount} vínculos não puderam ser removidos.`,
            );
          }

          return result?.deletedIds ?? removable.map((item) => item.assignmentId);
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível remover os vínculos selecionados."));
          return undefined;
        }
      },
      {
        title: "Remover vinculações selecionadas?",
        description: `${removable.length} vinculaç${
          removable.length === 1 ? "ão será removida" : "ões serão removidas"
        }.`,
        confirmText: "Remover",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuUnlink,
      },
    );
  };

  return {
    handleEdit,
    handleRemove,
    handleRemoveMany,
    confirmationProps,
    isMutating: deleteMutation.isPending || deleteManyMutation.isPending,
  };
}

export default useFormAssignmentActions;
