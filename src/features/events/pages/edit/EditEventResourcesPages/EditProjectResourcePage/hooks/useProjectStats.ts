import { useMemo } from "react";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { ResourceAttentionItem } from "@/features/events/types/edit/resource/resource-overview.types";
import {
  PROJECT_EVALUATED_STAT_CONFIG,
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
// com sessão designada), computado no backend a partir de
// ProjectSessionAssignment. Com o evento encerrado esse card dá lugar a
// "Avaliados" (Project.status === "evaluated").
export const useProjectStats = (
  projects: EditProjectItem[],
  attentionItems: ResourceAttentionItem[],
  isEventClosed = false,
): ProjectStatResult[] => {
  return useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.isPublished).length;
    const scheduled = projects.filter((p) => p.isScheduled).length;
    const evaluated = projects.filter((p) => p.status === "evaluated").length;
    const attention = attentionItems.length;

    const valueByKey: Record<ProjectStatKey, number> = {
      total,
      published,
      scheduled,
      evaluated,
      attention,
    };

    return PROJECT_STATS_CONFIG.map((config) =>
      config.key === "scheduled" && isEventClosed ? PROJECT_EVALUATED_STAT_CONFIG : config,
    ).map((config) => ({
      ...config,
      value: valueByKey[config.key],
    }));
  }, [projects, attentionItems, isEventClosed]);
};
