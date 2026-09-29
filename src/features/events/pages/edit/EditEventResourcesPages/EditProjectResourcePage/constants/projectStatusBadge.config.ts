import { IconType } from "react-icons";
import { LuCalendarClock, LuFilePen, LuGlobe } from "react-icons/lu";
import { ResourceBadgeVariant } from "@/features/events/types/edit/resource/resource-overview.types";

interface ProjectStatusBadge {
  label: string;
  variant: ResourceBadgeVariant;
  icon: IconType;
}

export function getProjectPublishBadge(isPublished: boolean): ProjectStatusBadge {
  return isPublished
    ? { label: "Publicado", variant: "success", icon: LuGlobe }
    : { label: "Rascunho", variant: "neutral", icon: LuFilePen };
}

// "Agendado" = publicado + ao menos 1 FormAssignment com sessão designada
// (ver Project.isScheduled, calculado no backend a partir de
// ProjectSessionAssignment). NÃO usa mais o antigo enum ProjectStatus
// (scheduled/in_progress/incomplete/presented/not_presented) — aquele campo
// é um stub que sempre retorna "scheduled" até `Evaluation` existir de
// verdade (Tarefa 4); expor essas fases hoje só confundia, já que nenhum
// projeto nunca cai nelas. Quando Evaluation for implementada, esta função
// volta a crescer com as demais fases.
export function getProjectPhaseBadge(
  project: { isPublished: boolean; isScheduled?: boolean },
): ProjectStatusBadge | null {
  if (!project.isPublished || !project.isScheduled) return null;
  return { label: "Agendado", variant: "neutral", icon: LuCalendarClock };
}

export function getProjectStatusBadge(
  project: { isPublished: boolean; isScheduled?: boolean },
): ProjectStatusBadge {
  return getProjectPhaseBadge(project) ?? getProjectPublishBadge(project.isPublished);
}
