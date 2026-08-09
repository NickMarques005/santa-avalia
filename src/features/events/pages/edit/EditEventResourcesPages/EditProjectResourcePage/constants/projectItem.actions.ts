import {
  LuArrowUpRight,
  LuPencilLine,
  LuCopy,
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
  | "delete";

export interface ProjectItemActionHandlers {
  onOpenProject?: (project: EditProjectItem) => void;
  onEditProject?: (project: EditProjectItem) => void;
  onDuplicateProject?: (project: EditProjectItem) => void;
  onTogglePublishProject?: (project: EditProjectItem) => void;
  onDeleteProject?: (project: EditProjectItem) => void;
}

export function getProjectItemActions(
  project: EditProjectItem,
): ActionDropdownOption<ProjectRowActionType>[] {
  return [
    {
      label: "Abrir",
      value: "open",
      icon: LuArrowUpRight,
      hasBottomDivider: true,
    },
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
    },
    { label: "Excluir", value: "delete", icon: LuTrash2, variant: "danger" },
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
  else if (value === "delete") handlers?.onDeleteProject?.(project);
}
