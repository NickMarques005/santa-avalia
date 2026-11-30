import { useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { getErrorMessage } from "@/shared/utils/error/getErrorMessage";
import type { DisciplineDraftsTarget } from "@/features/disciplines/hooks/useDisciplineDraftsBehavior";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import {
  useCreatePresentationDisciplines,
  usePresentationDiscipline,
  useSetPresentationDisciplineProjects,
} from "@/features/presentations/services/presentation.api";

export type DisciplinePanel =
  | { kind: "create" }
  | { kind: "templates" }
  | { kind: "edit"; discipline: EditDisciplineItem }
  | { kind: "link-projects"; discipline: EditDisciplineItem }
  | null;

// Painel ativo (criar, templates, editar), remoção e o alvo de criação que os painéis do evento reaproveitam.
export const usePresentationDisciplineActions = (presentationId: string) => {
  const { success, error } = useRequestToast();
  const [panel, setPanel] = useState<DisciplinePanel>(null);
  const [toDelete, setToDelete] = useState<EditDisciplineItem | null>(null);
  const createMutation = useCreatePresentationDisciplines();
  const disciplineMutation = usePresentationDiscipline();
  const projectsMutation = useSetPresentationDisciplineProjects();
  const [toUnlinkAll, setToUnlinkAll] = useState<EditDisciplineItem | null>(null);

  // Os painéis de criar/templates do evento gravam por este alvo — aqui, na apresentação.
  const createTarget: DisciplineDraftsTarget = {
    createMany: async (items) => (await createMutation.mutateAsync({ presentationId, items })).data,
    isSubmitting: createMutation.isPending,
    contextLabel: "à apresentação",
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await disciplineMutation.mutateAsync({ presentationId, disciplineId: toDelete.id, action: "delete" });
      success(`A disciplina ${toDelete.name} foi removida.`, "Disciplina removida");
      setToDelete(null);
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível remover a disciplina."));
    }
  };

  /** Grava o conjunto final de projetos da disciplina ([] desvincula todos). Retorna se deu certo. */
  const saveProjects = async (discipline: EditDisciplineItem, projectIds: string[]) => {
    try {
      await projectsMutation.mutateAsync({ presentationId, disciplineId: discipline.id, projectIds });
      success(
        projectIds.length
          ? `${discipline.name} agora tem ${projectIds.length} ${projectIds.length === 1 ? "projeto" : "projetos"}.`
          : `${discipline.name} não tem mais projetos vinculados.`,
        "Projetos da disciplina atualizados",
      );
      return true;
    } catch (e) {
      error(getErrorMessage(e, "Não foi possível atualizar os projetos da disciplina."));
      return false;
    }
  };

  const confirmUnlinkAll = async () => {
    if (toUnlinkAll && (await saveProjects(toUnlinkAll, []))) setToUnlinkAll(null);
  };

  return {
    panel,
    openLinkProjects: (discipline: EditDisciplineItem) => setPanel({ kind: "link-projects", discipline }),
    saveProjects,
    isSavingProjects: projectsMutation.isPending,
    toUnlinkAll,
    requestUnlinkAll: setToUnlinkAll,
    cancelUnlinkAll: () => setToUnlinkAll(null),
    confirmUnlinkAll,
    openCreate: () => setPanel({ kind: "create" }),
    openTemplates: () => setPanel({ kind: "templates" }),
    openEdit: (discipline: EditDisciplineItem) => setPanel({ kind: "edit", discipline }),
    closePanel: () => setPanel(null),
    createTarget,
    toDelete,
    requestDelete: setToDelete,
    cancelDelete: () => setToDelete(null),
    confirmDelete,
    isDeleting: disciplineMutation.isPending,
  };
};
