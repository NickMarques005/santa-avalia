import { useMemo } from "react";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import { ResourceAttentionItem } from "@/features/events/mocks/eventResourcesMockData";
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
// "Incompletos" usa ProjectStatus === "incomplete" (0 < avaliações completed < N),
// que é dado real derivado das Evaluations — não progressPct, que foi
// descartado por não ter denominador confiável para formulários/critérios.
export const useProjectStats = (
  projects: EditProjectItem[],
  attentionItems: ResourceAttentionItem[],
): ProjectStatResult[] => {
  return useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.isPublished).length;
    const incomplete = projects.filter((p) => p.status === "incomplete").length;
    const attention = attentionItems.length;

    const valueByKey: Record<ProjectStatKey, number> = {
      total,
      published,
      incomplete,
      attention,
    };

    return PROJECT_STATS_CONFIG.map((config) => ({
      ...config,
      value: valueByKey[config.key],
    }));
  }, [projects, attentionItems]);
};
