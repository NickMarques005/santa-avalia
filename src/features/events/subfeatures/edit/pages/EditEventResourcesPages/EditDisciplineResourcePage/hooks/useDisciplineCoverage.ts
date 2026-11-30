import { useMemo } from "react";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import {
  DISCIPLINE_LINKAGE_CONFIG,
  DISCIPLINE_LINKAGE_ORDER,
  DisciplineLinkageKey,
} from "../constants/disciplineCoverage.constants";

export interface DisciplineCoverageSegment {
  key: DisciplineLinkageKey;
  label: string;
  color: string;
  count: number;
  percentage: number;
}

export interface DisciplineCoverageResult {
  segments: DisciplineCoverageSegment[];
  total: number;
}

// Cobertura é estritamente sobre vínculo a projeto (projectsCount > 0),
// binário — não mistura com isTemplate, que é outra pergunta e já tem seu
// próprio stat card.
export const useDisciplineCoverage = (
  disciplines: EditDisciplineItem[],
): DisciplineCoverageResult => {
  return useMemo(() => {
    const total = disciplines.length;
    const counts: Record<DisciplineLinkageKey, number> = {
      linked: 0,
      unlinked: 0,
    };

    disciplines.forEach((d) => {
      counts[d.projectsCount > 0 ? "linked" : "unlinked"] += 1;
    });

    const segments = DISCIPLINE_LINKAGE_ORDER.map((key) => {
      const config = DISCIPLINE_LINKAGE_CONFIG[key];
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
  }, [disciplines]);
};
