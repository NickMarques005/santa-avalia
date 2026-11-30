import { LuGlobe, LuGlobeLock, LuTriangleAlert } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { usePublishEventProject } from "@/features/projects/services/usePublishEventProject.api";
import { useUnpublishEventProject } from "@/features/projects/services/useUnpublishEventProject.api";
import { useEmergencyUnpublishEventProject } from "@/features/projects/services/useEmergencyUnpublishEventProject.api";
import type { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseProjectPublicationActionsParams {
  eventId: string | null;
  // Injetado por quem chama (useEventProjectActions/useProjectDetailActions)
  // em vez de instanciar useConfirmAction aqui — este hook é compartilhado
  // entre lista e detalhe, e cada página só deve ter 1 ConfirmationFloatingPanel
  // montado, não 2 concorrentes.
  confirmAndRun: ReturnType<typeof useConfirmAction>["confirmAndRun"];
}

// isPublished (trava de configuração) vs. status (leitura de execução) são
// eixos independentes — ver RDN de Projetos seção 1. Este hook só cuida da
// trava (publish/unpublish/emergency-unpublish); status é sempre lido do
// backend, nunca escrito daqui.
export function useProjectPublicationActions({
  eventId,
  confirmAndRun,
}: UseProjectPublicationActionsParams) {
  const { success, error } = useRequestToast();
  const { user } = useUser();
  const { currentEvent } = useCurrentEditEvent();
  const { isOrganizer } = useEventManagementPermissions(currentEvent?.event);
  const isAdmin = user?.role === "administrador";
  // Despublicar de emergência é ação de risco elevado — exige organizador
  // OU admin, não basta canManageResources (RDN de Projetos seção 2).
  const canEmergencyUnpublish = isOrganizer || isAdmin;

  const publishMutation = usePublishEventProject();
  const unpublishMutation = useUnpublishEventProject();
  const emergencyMutation = useEmergencyUnpublishEventProject();

  const handlePublish = (project: EditProjectItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await publishMutation.mutateAsync({ eventId, projectId: project.id });
          success(`A configuração de ${project.name} virou um snapshot travado`, "Projeto publicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível publicar o projeto."));
        }
      },
      {
        title: "Publicar projeto?",
        description:
          "A configuração (disciplinas, formulários e avaliadores vinculados) vira um snapshot travado.",
        confirmText: "Publicar",
        cancelText: "Cancelar",
        icon: LuGlobe,
      },
    );
  };

  const handleUnpublish = (project: EditProjectItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await unpublishMutation.mutateAsync({ eventId, projectId: project.id });
          success(`A configuração de ${project.name} voltou a ficar editável`, "Projeto despublicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível despublicar o projeto."));
        }
      },
      {
        title: "Despublicar projeto?",
        description:
          "A configuração volta a ficar editável. Bloqueado automaticamente se já houver avaliação concluída vinculada.",
        confirmText: "Despublicar",
        cancelText: "Cancelar",
        icon: LuGlobeLock,
      },
    );
  };

  // Ignora o bloqueio normal de avaliação concluída — só organizador/admin,
  // sempre com aviso explícito (ação rara, fica registrada no histórico do
  // evento com um EventActivityKind próprio no backend).
  const handleEmergencyUnpublish = (project: EditProjectItem) => {
    if (!eventId || !canEmergencyUnpublish) return;

    confirmAndRun(
      async () => {
        try {
          await emergencyMutation.mutateAsync({ eventId, projectId: project.id });
          success(`${project.name} saiu do evento e voltou a rascunho`, "Projeto retirado do evento");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível despublicar o projeto."));
        }
      },
      {
        title: "Retirar projeto do evento?",
        description:
          "O projeto volta a rascunho mesmo com avaliações iniciadas. As avaliações enviadas continuam contando no ranking e nos relatórios (até o projeto ser arquivado), as em andamento ficam bloqueadas e as ainda não iniciadas são descartadas. Republicar devolve tudo ao avaliador. Fica registrado no histórico do evento.",
        confirmText: "Retirar do evento",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTriangleAlert,
      },
    );
  };

  return {
    handlePublish,
    handleUnpublish,
    handleEmergencyUnpublish,
    canEmergencyUnpublish,
    isMutating:
      publishMutation.isPending || unpublishMutation.isPending || emergencyMutation.isPending,
  };
}

export default useProjectPublicationActions;
