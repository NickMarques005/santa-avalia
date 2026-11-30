import { LuCopy, LuArchive, LuArchiveRestore, LuGlobe, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventProject } from "@/features/projects/services/useCreateEventProject.api";
import { useArchiveEventProject } from "@/features/projects/services/useArchiveEventProject.api";
import { useUnarchiveEventProject } from "@/features/projects/services/useUnarchiveEventProject.api";
import { useDeleteEventProject } from "@/features/projects/services/useDeleteEventProject.api";
import { usePublishManyEventProjects } from "@/features/projects/services/usePublishManyEventProjects.api";
import { useProjectPublicationActions } from "@/features/projects/hooks/useProjectPublicationActions";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import { getProjectLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

export interface UseEventProjectActionsParams {
  eventId: string | null;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Ações da lista de projetos. Duplicar não tem endpoint dedicado no backend
// (confirmado — rotas reais são só LIST/CREATE/GET/UPDATE/DELETE/PUBLISH/
// UNPUBLISH/EMERGENCY/ARCHIVE/UNARCHIVE/LINK_DISCIPLINE) — vira "criar novo
// projeto com os mesmos campos", mesmo truque de useEventDisciplineActions.
export function useEventProjectActions({ eventId }: UseEventProjectActionsParams) {
  const { success, error } = useRequestToast();
  // Única instância de useConfirmAction pra toda a página — publication
  // (injetada) e as ações abaixo compartilham o mesmo ConfirmationFloatingPanel,
  // evitando 2 diálogos concorrentes na mesma tela.
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const createMutation = useCreateEventProject();
  const archiveMutation = useArchiveEventProject();
  const unarchiveMutation = useUnarchiveEventProject();
  const deleteMutation = useDeleteEventProject();
  const publishManyMutation = usePublishManyEventProjects();

  const publication = useProjectPublicationActions({ eventId, confirmAndRun });

  const handleDuplicateProject = (project: EditProjectItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await createMutation.mutateAsync({
            eventId,
            payload: {
              name: `${project.name} (cópia)`,
              description: project.description ?? undefined,
              groupMembers: project.groupMembers,
              disciplineIds: project.disciplineIds,
            },
          });
          success(`${project.name} (cópia) foi criado`, "Projeto duplicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar o projeto."));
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

  const handleArchiveProject = (project: EditProjectItem) => {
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

  const handleUnarchiveProject = (project: EditProjectItem) => {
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

  const handleDeleteProject = (project: EditProjectItem) => {
    if (!eventId) return;
    const lockReason = getProjectLockReason(project, "delete");
    if (lockReason) return error(lockReason);

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, projectId: project.id });
          success(`${project.name} foi removido do evento`, "Projeto excluído com sucesso");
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

  // Sem endpoint de bulk-delete no backend — 1 chamada por item via
  // Promise.allSettled, mesmo padrão de handleDeleteManyForms/
  // handleDeleteManyDisciplines.
  const handleDeleteManyProjects = (projects: EditProjectItem[]) => {
    if (!eventId || projects.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        const results = await Promise.allSettled(
          projects.map((p) =>
            deleteMutation.mutateAsync({ eventId, projectId: p.id }).then(() => p.id),
          ),
        );

        const succeededIds = results
          .filter((r): r is PromiseFulfilledResult<string> => r.status === "fulfilled")
          .map((r) => r.value);
        const failedCount = results.length - succeededIds.length;

        if (succeededIds.length > 0) {
          success(
            succeededIds.length === 1
              ? "1 projeto foi removido do evento"
              : `${succeededIds.length} projetos foram removidos do evento`,
            "Projetos excluídos com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === 1
              ? "1 projeto não pôde ser excluído."
              : `${failedCount} projetos não puderam ser excluídos.`,
          );
        }

        return succeededIds;
      },
      {
        title: "Excluir projetos selecionados?",
        description: `Tem certeza que deseja excluir ${projects.length} projeto${
          projects.length === 1 ? "" : "s"
        }? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuTrash2,
      },
    );
  };

  const handleArchiveManyProjects = (projects: EditProjectItem[]) => {
    if (!eventId || projects.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        const results = await Promise.allSettled(
          projects.map((p) =>
            archiveMutation.mutateAsync({ eventId, projectId: p.id }).then(() => p.id),
          ),
        );

        const succeededIds = results
          .filter((r): r is PromiseFulfilledResult<string> => r.status === "fulfilled")
          .map((r) => r.value);
        const failedCount = results.length - succeededIds.length;

        if (succeededIds.length > 0) {
          success(
            succeededIds.length === 1
              ? "1 projeto saiu das listagens ativas"
              : `${succeededIds.length} projetos saíram das listagens ativas`,
            "Projetos arquivados com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === 1
              ? "1 projeto não pôde ser arquivado."
              : `${failedCount} projetos não puderam ser arquivados.`,
          );
        }

        return succeededIds;
      },
      {
        title: "Arquivar projetos selecionados?",
        description: `Tem certeza que deseja arquivar ${projects.length} projeto${
          projects.length === 1 ? "" : "s"
        }?`,
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuArchive,
      },
    );
  };

  // Publicação em lote: 1 chamada ao endpoint de bulk-publish. O chamador só manda projetos aptos
  // (usePublishSelection), mas o backend revalida cada um — os que falharem voltam em `failed` e
  // seguem selecionados na lista. Resolve com o resumo, ou undefined se o diálogo for cancelado.
  const handlePublishManyProjects = (projects: EditProjectItem[]) => {
    if (!eventId || projects.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        try {
          const response = await publishManyMutation.mutateAsync({
            eventId,
            projectIds: projects.map((p) => p.id),
          });
          const published = response.data?.published ?? [];
          const failed = response.data?.failed ?? [];

          if (published.length > 0) {
            success(
              published.length === 1
                ? "A configuração de 1 projeto virou um snapshot travado"
                : `A configuração de ${published.length} projetos virou um snapshot travado`,
              "Projetos publicados com sucesso",
            );
          }
          if (failed.length > 0) {
            const nameById = new Map(projects.map((p) => [p.id, p.name]));
            const first = failed[0];
            const firstName = nameById.get(first.id) ?? "Projeto";
            error(
              failed.length === 1
                ? `"${firstName}" não pôde ser publicado: ${first.reason}`
                : `${failed.length} projetos não puderam ser publicados (ex.: "${firstName}": ${first.reason})`,
            );
          }

          return { publishedCount: published.length, failedCount: failed.length };
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível publicar os projetos selecionados."));
          return { publishedCount: 0, failedCount: projects.length };
        }
      },
      {
        title: "Publicar projetos selecionados?",
        description: `${projects.length} projeto${
          projects.length === 1 ? "" : "s"
        } ${
          projects.length === 1 ? "será publicado" : "serão publicados"
        }. A configuração de cada um (disciplinas, formulários e avaliadores vinculados) vira um snapshot travado.`,
        confirmText: "Publicar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuGlobe,
      },
    );
  };

  return {
    ...publication,
    handlePublishManyProjects,
    handleDuplicateProject,
    handleArchiveProject,
    handleUnarchiveProject,
    handleDeleteProject,
    handleDeleteManyProjects,
    handleArchiveManyProjects,
    confirmationProps,
    isMutating:
      createMutation.isPending ||
      archiveMutation.isPending ||
      unarchiveMutation.isPending ||
      deleteMutation.isPending ||
      publishManyMutation.isPending ||
      publication.isMutating,
  };
}

export default useEventProjectActions;
