import { EventActivityKind } from "@/features/activities/types/activity.types";
import { IconType } from "react-icons";
import {
  LuFolderPlus,
  LuPencil,
  LuTrash2,
  LuFileCheck,
  LuPaperclip,
  LuFileX,
  LuUpload,
} from "react-icons/lu";

// Kinds de EventActivity relevantes para o card de Atividade Recente de projetos.
// Filtra scope "project" + estes kinds específicos (evaluation-published também
// aparece aqui pois é um marco relevante para quem gerencia o projeto).
export const PROJECT_ACTIVITY_KINDS: EventActivityKind[] = [
  "project-created",
  "project-updated",
  "project-deleted",
  "form-attached-to-project",
  "form-detached-from-project",
  "evaluation-published",
  "resource-uploaded",
];

interface ProjectActivityKindConfig {
  icon: IconType;
  iconColor: string;
}

export const PROJECT_ACTIVITY_KIND_CONFIG: Record<
  string,
  ProjectActivityKindConfig
> = {
  "project-created": { icon: LuFolderPlus, iconColor: "#22c55e" },
  "project-updated": { icon: LuPencil, iconColor: "#3b82f6" },
  "project-deleted": { icon: LuTrash2, iconColor: "#ef4444" },
  "form-attached-to-project": { icon: LuPaperclip, iconColor: "#a855f7" },
  "form-detached-from-project": { icon: LuFileX, iconColor: "#a1a1aa" },
  "evaluation-published": { icon: LuFileCheck, iconColor: "#22c55e" },
  "resource-uploaded": { icon: LuUpload, iconColor: "#f59e0b" },
};

export { RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE as PROJECT_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
