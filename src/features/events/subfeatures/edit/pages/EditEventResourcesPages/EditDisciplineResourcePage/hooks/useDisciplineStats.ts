import { useMemo } from "react";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import {
  DISCIPLINE_STATS_CONFIG,
  DisciplineStatKey,
} from "../constants/disciplineStats.constants";

export interface DisciplineStatResult {
  key: DisciplineStatKey;
  icon: (typeof DISCIPLINE_STATS_CONFIG)[number]["icon"];
  label: string;
  value: number;
}

export const useDisciplineStats = (
  disciplines: EditDisciplineItem[],
): DisciplineStatResult[] => {
  return useMemo(() => {
    const total = disciplines.length;
    const linked = disciplines.filter((d) => d.projectsCount > 0).length;
    const templates = disciplines.filter((d) => d.isTemplate).length;
    const unlinked = disciplines.filter((d) => d.projectsCount === 0).length;

    const valueByKey: Record<DisciplineStatKey, number> = {
      total,
      linked,
      templates,
      unlinked,
    };

    return DISCIPLINE_STATS_CONFIG.map((config) => ({
      ...config,
      value: valueByKey[config.key],
    }));
  }, [disciplines]);
};
