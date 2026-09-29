import { useMemo } from "react";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { ResourceAttentionItem } from "@/features/events/types/edit/resource/resource-overview.types";
import {
  PROJECT_STATS_CONFIG,
  ProjectStatKey,
} from "../constants/projectStats.constants";

export interface ProjectStatResult {
  key: ProjectStatKey;
  icon: (typeof PROJECT_STATS_CONFIG)[number]["icon"];
  label: string;
  description: string;
  value: number;
}

// "Publicados" usa isPublished (mesma fonte do checklist de publicação).
// "Agendados" usa Project.isScheduled (publicado + ao menos 1 FormAssignment
// com sessão designada) — dado real, computado no backend a partir de
// ProjectSessionAssignment. Não usa mais ProjectStatus (scheduled/
// in_progress/incomplete/...): aquele campo é um stub que sempre retorna
// "scheduled" até `Evaluation` existir de verdade (Tarefa 4), então
// "incomplete" nunca batia pra nenhum projeto.
export const useProjectStats = (
  projects: EditProjectItem[],
  attentionItems: ResourceAttentionItem[],
): ProjectStatResult[] => {
  return useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.isPublished).length;
    const scheduled = projects.filter((p) => p.isScheduled).length;
    const attention = attentionItems.length;

    const valueByKey: Record<ProjectStatKey, number> = {
      total,
      published,
      scheduled,
      attention,
    };

    return PROJECT_STATS_CONFIG.map((config) => ({
      ...config,
      value: valueByKey[config.key],
    }));
  }, [projects, attentionItems]);
};
