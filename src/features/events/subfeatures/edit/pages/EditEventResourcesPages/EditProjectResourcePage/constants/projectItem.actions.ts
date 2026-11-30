import {
  LuArrowUpRight,
  LuPencilLine,
  LuCopy,
  LuArchive,
  LuTrash2,
  LuEye,
  LuEyeOff,
} from "react-icons/lu";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import {
  getProjectLockReason,
  isEventLiveStatus,
  LIVE_PROJECT_UNPUBLISH_REASON,
} from "@/features/events/helpers/resourceLockReasons.helper";

export type ProjectRowActionType =
  | "open"
  | "edit"
  | "duplicate"
  | "togglePublish"
  | "archive"
  | "delete";

export interface ProjectItemActionHandlers {
  onOpenProject?: (project: EditProjectItem) => void;
  onEditProject?: (project: EditProjectItem) => void;
  onDuplicateProject?: (project: EditProjectItem) => void;
  onTogglePublishProject?: (project: EditProjectItem) => void;
  onArchiveProject?: (project: EditProjectItem) => void;
  onDeleteProject?: (project: EditProjectItem) => void;
}

// Editar/duplicar/publicar/excluir são ações de gerenciamento — só aparecem
// pra quem tem canManageResources (organizador ou role com a permissão);
// "Abrir" é leitura, disponível pra qualquer um com acesso à aba.
// "Publicar" na linha usa `project.publishReadiness` (calculado na página a partir dos vínculos do
// evento — vínculo, formulários publicados, pesos e avaliadores; ver useEventProjectsPublishability).
// Antes só olhava `formCount`, que o backend não preenche, e bloqueava todo projeto. Sem esse dado
// (listagem sem a página), cai na checagem leve por `formIds`. "Despublicar" só trava com o evento em andamento.
function resolvePublishReadiness(
  project: EditProjectItem,
  eventStatus?: string | null,
): { allowed: boolean; reason?: string } {
  if (project.isPublished) {
    return isEventLiveStatus(eventStatus) ? { allowed: false, reason: LIVE_PROJECT_UNPUBLISH_REASON } : { allowed: true };
  }
  if (project.publishReadiness) {
    return { allowed: project.publishReadiness.canPublish, reason: project.publishReadiness.reason };
  }
  const hasLinkedForm = (project.formIds?.length ?? 0) > 0;
  return {
    allowed: hasLinkedForm,
    reason: hasLinkedForm ? undefined : "Vincule ao menos um formulário para publicar.",
  };
}

export function getProjectItemActions(
  project: EditProjectItem,
  canManageResources: boolean,
  eventStatus?: string | null,
): ActionDropdownOption<ProjectRowActionType>[] {
  const { allowed: publishAllowed, reason: publishBlockedReason } = resolvePublishReadiness(project, eventStatus);
  // Publicado = congelado: arquivar/excluir exigem despublicar antes (e com avaliação iniciada, excluir
  // nunca — só arquivar). Espelha project.service; o motivo aparece no próprio item do menu.
  const archiveLockReason = getProjectLockReason(project, "archive");
  const deleteLockReason = getProjectLockReason(project, "delete");

  return [
    {
      label: "Abrir",
      value: "open",
      icon: LuArrowUpRight,
      hasBottomDivider: true,
    },
    ...(canManageResources
      ? ([
          { label: "Editar", value: "edit", icon: LuPencilLine },
          {
            label: "Duplicar",
            value: "duplicate",
            icon: LuCopy,
            hasBottomDivider: true,
          },
          {
            label: project.isPublished ? "Despublicar" : "Publicar",
            value: "togglePublish",
            icon: project.isPublished ? LuEyeOff : LuEye,
            hasBottomDivider: true,
            disabled: !publishAllowed,
            description: publishAllowed ? undefined : publishBlockedReason,
          },
          {
            label: "Arquivar",
            value: "archive",
            icon: LuArchive,
            disabled: !!archiveLockReason,
            description: archiveLockReason,
          },
          {
            label: "Excluir",
            value: "delete",
            icon: LuTrash2,
            variant: "danger",
            disabled: !!deleteLockReason,
            description: deleteLockReason,
          },
        ] as ActionDropdownOption<ProjectRowActionType>[])
      : []),
  ];
}

export function handleProjectItemAction(
  value: ProjectRowActionType,
  project: EditProjectItem,
  handlers?: ProjectItemActionHandlers,
) {
  if (value === "open") handlers?.onOpenProject?.(project);
  else if (value === "edit") handlers?.onEditProject?.(project);
  else if (value === "duplicate") handlers?.onDuplicateProject?.(project);
  else if (value === "togglePublish")
    handlers?.onTogglePublishProject?.(project);
  else if (value === "archive") handlers?.onArchiveProject?.(project);
  else if (value === "delete") handlers?.onDeleteProject?.(project);
}
