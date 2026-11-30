import { LuCopy, LuArchive, LuArchiveRestore, LuTrash2, LuUnlink } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventProject } from "@/features/projects/services/useCreateEventProject.api";
import { useArchiveEventProject } from "@/features/projects/services/useArchiveEventProject.api";
import { useUnarchiveEventProject } from "@/features/projects/services/useUnarchiveEventProject.api";
import { useDeleteEventProject } from "@/features/projects/services/useDeleteEventProject.api";
import { useUpdateEventProject } from "@/features/projects/services/useUpdateEventProject.api";
import { useProjectPublicationActions } from "@/features/projects/hooks/useProjectPublicationActions";
import { useEditEventProjectDetail } from "@/features/events/subfeatures/edit/contexts/EditEventProjectDetailContext";
import { useLinkProjectDisciplines } from "@/features/events/subfeatures/edit/contexts/LinkProjectDisciplinesContext";
import { useLinkProjectForms } from "@/features/events/subfeatures/edit/contexts/LinkProjectFormsContext";
import { useDeleteFormAssignmentsBulk } from "@/features/form/services/form-assignment/useDeleteFormAssignmentsBulk.api";
import type { EditProjectDetail, EditProjectItem, ProjectDisciplineLink } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import { getProjectLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

export interface UseProjectDetailActionsParams {
  eventId: string | null;
  onDeleted: () => void;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function useProjectDetailActions({ eventId, onDeleted }: UseProjectDetailActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const createMutation = useCreateEventProject();
  const archiveMutation = useArchiveEventProject();
  const unarchiveMutation = useUnarchiveEventProject();
  const deleteMutation = useDeleteEventProject();
  const updateMutation = useUpdateEventProject();
  const deleteFormAssignmentsMutation = useDeleteFormAssignmentsBulk();

  const publication = useProjectPublicationActions({ eventId, confirmAndRun });

  const { open: openEditSidebar } = useEditEventProjectDetail();
  const { open: openAttachDisciplines } = useLinkProjectDisciplines();
  const { open: openLinkForms } = useLinkProjectForms();

  const handleOpenEditSidebar = (project: EditProjectDetail) => openEditSidebar(project);
  const handleOpenAttachDisciplines = (project: EditProjectDetail) => openAttachDisciplines(project);
  const handleOpenLinkForms = (project: EditProjectDetail) => openLinkForms(project);

  // Mesmo truque de handleDuplicateProject em useEventProjectActions — sem
  // endpoint dedicado de duplicação de projeto, vira "criar novo projeto com
  // os mesmos campos". Devolve o projeto criado pra quem chamou poder
  // navegar até o detalhe da cópia.
  const handleDuplicate = (
    project: EditProjectDetail,
  ): Promise<EditProjectItem | undefined> | undefined => {
    if (!eventId) return undefined;

    return confirmAndRun(
      async () => {
        try {
          const created = await createMutation.mutateAsync({
            eventId,
            payload: {
              name: `${project.name} (cópia)`,
              description: project.description ?? undefined,
              groupMembers: project.groupMembers,
              disciplineIds: project.disciplineIds,
            },
          });
          success(`${project.name} (cópia) foi criado`, "Projeto duplicado com sucesso");
          return created;
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar o projeto."));
          return undefined;
        }
      },
      {
        title: "Duplicar projeto?",
        description: `Uma cópia de "${project.name}" será criada com os mesmos dados.`,
        confirmText: "Duplicar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuCopy,
      },
    );
  };

  const handleArchive = (project: EditProjectDetail) => {
    if (!eventId) return;
    const lockReason = getProjectLockReason(project, "archive");
    if (lockReason) return error(lockReason);

    confirmAndRun(
      async () => {
        try {
          await archiveMutation.mutateAsync({ eventId, projectId: project.id });
          success(`${project.name} saiu das listagens ativas`, "Projeto arquivado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível arquivar o projeto."));
        }
      },
      {
        title: "Arquivar projeto?",
        description: `"${project.name}" sai das listagens ativas.`,
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuArchive,
      },
    );
  };

  const handleUnarchive = (project: EditProjectDetail) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await unarchiveMutation.mutateAsync({ eventId, projectId: project.id });
          success(`${project.name} voltou pras listagens ativas`, "Projeto desarquivado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível desarquivar o projeto."));
        }
      },
      {
        title: "Desarquivar projeto?",
        description: `"${project.name}" volta pras listagens ativas.`,
        confirmText: "Desarquivar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuArchiveRestore,
      },
    );
  };

  // Desvincular é só um PATCH com disciplineIds sem o id da disciplina —
  // mesmo endpoint usado por LinkProjectDisciplinesFloatingPanel para
  // anexar, então nenhum endpoint dedicado de "unlink" é necessário.
  const handleUnlinkDiscipline = (
    project: EditProjectDetail,
    discipline: ProjectDisciplineLink,
  ) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await updateMutation.mutateAsync({
            eventId,
            projectId: project.id,
            payload: {
              disciplineIds: (project.disciplineIds ?? []).filter(
                (id) => id !== discipline.id,
              ),
            },
          });
          success(`${discipline.name} foi desvinculada de ${project.name}`, "Disciplina desvinculada com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível desvincular a disciplina."));
        }
      },
      {
        title: "Desvincular disciplina?",
        description: `"${discipline.name}" será desvinculada de "${project.name}".`,
        confirmText: "Desvincular",
        cancelText: "Cancelar",
        danger: true,
        icon: LuUnlink,
      },
    );
  };

  // "Desvincular todos os recursos" — zera de uma vez o que o projeto tem
  // vinculado. Disciplinas são um PATCH único (disciplineIds: []), já que
  // o array vive no próprio projeto (mesmo endpoint de handleUnlinkDiscipline
  // acima, só que esvaziando tudo em vez de filtrar 1 id). Formulários são
  // entidades FormAssignment próprias — 1 DELETE em lote (ver
  // useDeleteFormAssignmentsBulk.api.ts / progress/RDN-3L-bulk-unlink-endpoints.md).
  // Só entram na leva os assignments que o projeto não publicado permite
  // remover (mesmo gate de handleRemove/handleRemoveMany — o backend também
  // recusa remover vínculo de projeto publicado, inclusive em lote).
  const handleUnlinkAllResources = (
    project: EditProjectDetail,
    formAssignmentIds: string[],
  ) => {
    if (!eventId) return Promise.resolve(undefined);

    const disciplineCount = project.disciplineIds?.length ?? 0;
    const removableFormIds = project.isPublished ? [] : formAssignmentIds;

    if (disciplineCount === 0 && removableFormIds.length === 0) {
      return Promise.resolve(undefined);
    }

    return confirmAndRun(
      async () => {
        let disciplinesUnlinked = 0;
        let disciplinesFailed = 0;
        if (disciplineCount > 0) {
          try {
            await updateMutation.mutateAsync({
              eventId,
              projectId: project.id,
              payload: { disciplineIds: [] },
            });
            disciplinesUnlinked = disciplineCount;
          } catch {
            disciplinesFailed = disciplineCount;
          }
        }

        let formsUnlinked = 0;
        let formsFailed = 0;
        if (removableFormIds.length > 0) {
          try {
            const response = await deleteFormAssignmentsMutation.mutateAsync({
              eventId,
              assignmentIds: removableFormIds,
              affectedProjectIds: [project.id],
            });
            formsUnlinked = response?.data?.deletedCount ?? removableFormIds.length;
            formsFailed = removableFormIds.length - formsUnlinked;
          } catch {
            formsFailed = removableFormIds.length;
          }
        }

        const succeededParts: string[] = [];
        if (disciplinesUnlinked > 0) {
          succeededParts.push(
            disciplinesUnlinked === 1
              ? "1 disciplina desvinculada"
              : `${disciplinesUnlinked} disciplinas desvinculadas`,
          );
        }
        if (formsUnlinked > 0) {
          succeededParts.push(
            formsUnlinked === 1
              ? "1 formulário desvinculado"
              : `${formsUnlinked} formulários desvinculados`,
          );
        }
        if (succeededParts.length > 0) {
          success(`${succeededParts.join(" e ")} de ${project.name}.`, "Recursos desvinculados com sucesso");
        }

        const failedParts: string[] = [];
        if (disciplinesFailed > 0) failedParts.push("as disciplinas");
        if (formsFailed > 0) failedParts.push("alguns formulários");
        if (failedParts.length > 0) {
          error(`Não foi possível desvincular ${failedParts.join(" e ")}.`);
        }
      },
      {
        title: "Desvincular todos os recursos?",
        description:
          project.isPublished && formAssignmentIds.length > 0
            ? `Todas as ${disciplineCount} disciplina${disciplineCount === 1 ? "" : "s"} vinculada${disciplineCount === 1 ? "" : "s"} a "${project.name}" serão desvinculadas. Os formulários vinculados não serão afetados — despublique o projeto para poder desvinculá-los.`
            : `Todas as disciplinas e formulários vinculados a "${project.name}" serão desvinculados. Essa ação não pode ser desfeita.`,
        confirmText: "Desvincular tudo",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuUnlink,
      },
    );
  };

  const handleDelete = (project: EditProjectDetail) => {
    if (!eventId) return;
    const lockReason = getProjectLockReason(project, "delete");
    if (lockReason) return error(lockReason);

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, projectId: project.id });
          success(`${project.name} foi removido do evento`, "Projeto excluído com sucesso");
          onDeleted();
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível excluir o projeto."));
        }
      },
      {
        title: "Excluir projeto?",
        description: `Tem certeza que deseja excluir ${project.name}? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuTrash2,
      },
    );
  };

  return {
    ...publication,
    handleDuplicate,
    handleArchive,
    handleUnarchive,
    handleDelete,
    handleUnlinkDiscipline,
    handleUnlinkAllResources,
    handleOpenEditSidebar,
    handleOpenAttachDisciplines,
    handleOpenLinkForms,
    confirmationProps,
    isMutating:
      createMutation.isPending ||
      archiveMutation.isPending ||
      unarchiveMutation.isPending ||
      deleteMutation.isPending ||
      updateMutation.isPending ||
      deleteFormAssignmentsMutation.isPending ||
      publication.isMutating,
  };
}

export default useProjectDetailActions;
