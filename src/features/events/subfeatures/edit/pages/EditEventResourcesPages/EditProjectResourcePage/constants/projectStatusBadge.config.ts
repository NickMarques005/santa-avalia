import { IconType } from "react-icons";
import {
  LuCalendarClock,
  LuCircleAlert,
  LuCircleCheck,
  LuCircleX,
  LuClipboardList,
  LuFilePen,
  LuGlobe,
} from "react-icons/lu";
import { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import type { ProjectStatus } from "@/shared/types/project/project.types";

export interface ProjectStatusBadge {
  label: string;
  variant: ResourceBadgeVariant;
  icon: IconType;
}

export function getProjectPublishBadge(isPublished: boolean): ProjectStatusBadge {
  return isPublished
    ? { label: "Publicado", variant: "success", icon: LuGlobe }
    : { label: "Rascunho", variant: "neutral", icon: LuFilePen };
}

// Fase do projeto publicado frente às avaliações (ver Project.status, calculado
// no backend). Avaliado/incompleto/não avaliado são resultados definitivos e
// têm prioridade; "Agendado" (Project.isScheduled = publicado + ao menos 1
// FormAssignment com sessão designada) só aparece enquanto nada foi avaliado.
export const RESULT_BADGES: Partial<Record<ProjectStatus, ProjectStatusBadge>> = {
  evaluated: { label: "Avaliado", variant: "success", icon: LuCircleCheck },
  incomplete: { label: "Incompleto", variant: "warning", icon: LuCircleAlert },
  not_evaluated: { label: "Não avaliado", variant: "danger", icon: LuCircleX },
  in_progress: { label: "Em avaliação", variant: "info", icon: LuClipboardList },
};

interface ProjectPhaseSource {
  isPublished: boolean;
  isScheduled?: boolean;
  status?: ProjectStatus;
}

export function getProjectPhaseBadge(project: ProjectPhaseSource): ProjectStatusBadge | null {
  if (!project.isPublished) return null;
  const result = project.status ? RESULT_BADGES[project.status] : undefined;
  if (result) return result;
  if (!project.isScheduled) return null;
  return { label: "Agendado", variant: "info", icon: LuCalendarClock };
}

export function getProjectStatusBadge(project: ProjectPhaseSource): ProjectStatusBadge {
  return getProjectPhaseBadge(project) ?? getProjectPublishBadge(project.isPublished);
}
