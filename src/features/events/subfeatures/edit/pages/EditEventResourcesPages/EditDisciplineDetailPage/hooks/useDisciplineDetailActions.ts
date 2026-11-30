import { LuCopy, LuUnlink, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventDiscipline } from "@/features/disciplines/services/useCreateEventDiscipline.api";
import { useDeleteEventDiscipline } from "@/features/disciplines/services/useDeleteEventDiscipline.api";
import { useUpdateEventProject } from "@/features/projects/services/useUpdateEventProject.api";
import { useUnlinkDisciplineProjects } from "@/features/disciplines/services/useUnlinkDisciplineProjects.api";
import type { EditDisciplineDetail, EditDisciplineItem, DisciplineProjectLink } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseDisciplineDetailActionsParams {
  eventId: string | null;
  onDeleted: () => void;
}

// Editar abre o painel de criação/edição direto via contexto (ver
// EditDisciplineDetailPage.tsx) — só excluir precisa de confirmação+mutation
// aqui.
export function useDisciplineDetailActions({ eventId, onDeleted }: UseDisciplineDetailActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const createMutation = useCreateEventDiscipline();
  const deleteMutation = useDeleteEventDiscipline();
  const updateProjectMutation = useUpdateEventProject();
  const unlinkProjectsMutation = useUnlinkDisciplineProjects();

  // Mesmo truque de handleDuplicateDiscipline em useEventDisciplineActions —
  // sem endpoint dedicado, vira "criar nova disciplina com os mesmos campos".
  const handleDuplicate = (
    discipline: EditDisciplineDetail,
  ): Promise<EditDisciplineItem | undefined> | undefined => {
    if (!eventId) return undefined;

    return confirmAndRun(
      async () => {
        try {
          const created = await createMutation.mutateAsync({
            eventId,
            payload: {
              name: `${discipline.name} (cópia)`,
              description: discipline.description,
              academicResponsibles: discipline.academicResponsibles,
            },
          });
          success(`${discipline.name} (cópia) foi criada`, "Disciplina duplicada com sucesso");
          return created;
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar a disciplina."));
          return undefined;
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

  // Mesmo PATCH de disciplineIds usado por LinkProjectDisciplinesFloatingPanel
  // pra anexar, só que removendo o id em vez de adicionar — não existe
  // (nem precisa existir) um endpoint dedicado de "unlink".
  const handleUnlinkProject = (
    project: DisciplineProjectLink,
    discipline: Pick<EditDisciplineDetail, "id" | "name">,
  ) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await updateProjectMutation.mutateAsync({
            eventId,
            projectId: project.id,
            payload: {
              disciplineIds: (project.disciplineIds ?? []).filter(
                (id) => id !== discipline.id,
              ),
            },
          });
          success(`${project.name} foi desvinculado de ${discipline.name}`, "Projeto desvinculado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível desvincular o projeto."));
        }
      },
      {
        title: "Desvincular projeto?",
        description: `"${project.name}" será desvinculado de "${discipline.name}".`,
        confirmText: "Desvincular",
        cancelText: "Cancelar",
        danger: true,
        icon: LuUnlink,
      },
    );
  };

  // 1 chamada em lote (ver useUnlinkDisciplineProjects.api.ts /
  // progress/RDN-3L-bulk-unlink-endpoints.md), não mais 1 PATCH por projeto
  // em Promise.allSettled. Usado tanto pela seleção manual (seção
  // "Projetos vinculados") quanto por handleUnlinkAllProjects abaixo — para
  // "todos", omite `projects` e deixa o backend resolver a lista atual.
  const runUnlinkProjects = async (
    discipline: Pick<EditDisciplineDetail, "id" | "name">,
    projects?: DisciplineProjectLink[],
  ) => {
    try {
      const response = await unlinkProjectsMutation.mutateAsync({
        eventId: eventId as string,
        disciplineId: discipline.id,
        projectIds: projects?.map((project) => project.id),
      });
      const unlinkedCount = response?.data?.unlinkedCount ?? projects?.length ?? 0;
      if (unlinkedCount > 0) {
        success(
          unlinkedCount === 1
            ? `1 projeto foi desvinculado de ${discipline.name}`
            : `${unlinkedCount} projetos foram desvinculados de ${discipline.name}`,
          "Projetos desvinculados com sucesso",
        );
      }
      return response?.data?.unlinkedProjectIds ?? projects?.map((p) => p.id) ?? [];
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível desvincular os projetos selecionados."));
      return undefined;
    }
  };

  const handleUnlinkProjects = (
    projects: DisciplineProjectLink[],
    discipline: Pick<EditDisciplineDetail, "id" | "name">,
  ) => {
    if (!eventId || projects.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(() => runUnlinkProjects(discipline, projects), {
      title: "Desvincular projetos selecionados?",
      description: `${projects.length} projeto${projects.length === 1 ? "" : "s"} ${
        projects.length === 1 ? "será desvinculado" : "serão desvinculados"
      } de "${discipline.name}".`,
      confirmText: "Desvincular",
      cancelText: "Cancelar",
      danger: true,
      keepOpenWhileRunning: true,
      icon: LuUnlink,
    });
  };

  const handleUnlinkAllProjects = (discipline: EditDisciplineDetail) => {
    if (!eventId || discipline.linkedProjects.length === 0) return Promise.resolve(undefined);

    const totalCount = discipline.linkedProjects.length;

    return confirmAndRun(
      // Omite `projects` de propósito — pede pro backend desvincular
      // "todos os atuais" em vez de mandar a lista que o client já tem
      // carregada (evita divergir se ela estiver stale).
      () => runUnlinkProjects(discipline),
      {
        title: "Desvincular todos os projetos?",
        description: `Todos os ${totalCount} projetos vinculados a "${discipline.name}" serão desvinculados. Essa ação não pode ser desfeita.`,
        confirmText: "Desvincular todos",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuUnlink,
      },
    );
  };

  const handleDelete = (discipline: EditDisciplineDetail) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, disciplineId: discipline.id });
          success(`${discipline.name} foi removida do evento`, "Disciplina excluída com sucesso");
          onDeleted();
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

  return {
    handleDuplicate,
    handleDelete,
    handleUnlinkProject,
    handleUnlinkProjects,
    handleUnlinkAllProjects,
    confirmationProps,
    isMutating:
      createMutation.isPending ||
      deleteMutation.isPending ||
      updateProjectMutation.isPending ||
      unlinkProjectsMutation.isPending,
  };
}

export default useDisciplineDetailActions;
