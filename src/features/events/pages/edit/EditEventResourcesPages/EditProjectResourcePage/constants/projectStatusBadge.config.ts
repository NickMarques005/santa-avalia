import { ProjectStatus } from "@/features/projects/types/project.types";
import { ResourceBadgeVariant } from "@/features/events/types/edit/resource/resource-overview.types";

export const PROJECT_STATUS_BADGE_CONFIG: Record<ProjectStatus, { label: string; variant: ResourceBadgeVariant }> = {
  scheduled: { label: "Agendado", variant: "neutral" },
  in_progress: { label: "Em andamento", variant: "warning" },
  incomplete: { label: "Incompleto", variant: "warning" },
  presented: { label: "Apresentado", variant: "success" },
  not_presented: { label: "Não apresentado", variant: "danger" },
};

export function getProjectPublishBadge(isPublished: boolean): { label: string; variant: ResourceBadgeVariant } {
  return isPublished ? { label: "Publicado", variant: "success" } : { label: "Rascunho", variant: "neutral" };
}

export function getProjectPhaseBadge(
  project: { isPublished: boolean; status?: ProjectStatus },
): { label: string; variant: ResourceBadgeVariant } | null {
  if (!project.isPublished) return null;
  if (!project.status) return { label: "Agendado", variant: "neutral" };
  return PROJECT_STATUS_BADGE_CONFIG[project.status];
}

export function getProjectStatusBadge(
  project: { isPublished: boolean; status?: ProjectStatus },
): { label: string; variant: ResourceBadgeVariant } {
  return getProjectPhaseBadge(project) ?? getProjectPublishBadge(project.isPublished);
}