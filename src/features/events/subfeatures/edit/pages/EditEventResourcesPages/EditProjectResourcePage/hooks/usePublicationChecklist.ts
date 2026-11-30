import { useMemo } from "react";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import { PUBLICATION_STATUS_CONFIG, PUBLICATION_STATUS_ORDER, PublicationStatusKey } from "../constants/publicationProjectChecklist.constants";

export interface PublicationChecklistSegment {
  key: PublicationStatusKey;
  label: string;
  color: string;
  count: number;
  percentage: number;
}

export interface PublicationChecklistResult {
  segments: PublicationChecklistSegment[];
  total: number;
}

// Classificação binária baseada só em isPublished. Não usa ProjectStatus nem
// progressPct — "avaliação incompleta" é uma pergunta diferente de "está
// publicado?", e mora no stat card "Incompletos" (useProjectStats.ts).
const classify = (project: EditProjectItem): PublicationStatusKey =>
  project.isPublished ? "published" : "draft";

export const usePublicationChecklist = (
  projects: EditProjectItem[],
): PublicationChecklistResult => {
  return useMemo(() => {
    const total = projects.length;
    const counts: Record<PublicationStatusKey, number> = {
      published: 0,
      draft: 0,
    };

    projects.forEach((project) => {
      counts[classify(project)] += 1;
    });

    const segments = PUBLICATION_STATUS_ORDER.map((key) => {
      const config = PUBLICATION_STATUS_CONFIG[key];
      const count = counts[key];
      return {
        key,
        label: config.label,
        color: config.color,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
      };
    });

    return { segments, total };
  }, [projects]);
};
