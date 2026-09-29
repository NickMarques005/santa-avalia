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
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";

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
// Checagem leve pra habilitar "Publicar" na linha da listagem — só a regra
// 1 (>= 1 formulário vinculado), via o computed formCount que já vem no
// item da lista. A regra 2 (todos os formulários vinculados publicados)
// exige os assignments completos do projeto (não presentes na listagem);
// ver useProjectPublishReadiness para a validação completa, usada na
// página de detalhe. "Despublicar" nunca é bloqueado por essa checagem.
function canAttemptPublish(project: EditProjectItem): boolean {
  return project.isPublished || (project.formCount ?? 0) > 0;
}

export function getProjectItemActions(
  project: EditProjectItem,
  canManageResources: boolean,
): ActionDropdownOption<ProjectRowActionType>[] {
  const publishAllowed = canAttemptPublish(project);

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
            description: publishAllowed
              ? undefined
              : "Vincule ao menos um formulário para publicar.",
          },
          { label: "Arquivar", value: "archive", icon: LuArchive },
          { label: "Excluir", value: "delete", icon: LuTrash2, variant: "danger" },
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
