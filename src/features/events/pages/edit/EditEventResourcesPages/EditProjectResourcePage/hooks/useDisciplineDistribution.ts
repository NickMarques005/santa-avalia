import { useMemo } from "react";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";

export interface DisciplineDistributionItem {
  disciplineId: string;
  name: string;
  count: number;
  percentage: number; // 0-100, arredondado
  color: string;
}

const UNASSIGNED_NAME = "Sem disciplina";
const UNASSIGNED_COLOR = "#d4d4d8";

// Paleta cíclica — reaproveitada por índice, então funciona para qualquer N
// de disciplinas (com N > paleta.length, cores se repetem, o que é aceitável
// já que a legenda por texto continua distinguindo por nome).
const PALETTE = [
  "#b91c1c",
  "#ea580c",
  "#ca8a04",
  "#16a34a",
  "#0891b2",
  "#2563eb",
  "#7c3aed",
  "#c026d3",
  "#db2777",
  "#57534e",
];

// Considera a disciplina principal do projeto (primeira em compactDisciplines).
// Um projeto conta em uma única disciplina, então os percentuais somam 100%.
export const useDisciplineDistribution = (
  projects: EditProjectItem[],
): DisciplineDistributionItem[] => {
  return useMemo(() => {
    const total = projects.length;
    const countByDiscipline = new Map<
      string,
      { name: string; count: number }
    >();

    projects.forEach((project) => {
      const primary = project.compactDisciplines?.[0];
      const id = primary?.id ?? "unassigned";
      const name = primary?.name ?? UNASSIGNED_NAME;

      const current = countByDiscipline.get(id);
      countByDiscipline.set(id, {
        name,
        count: (current?.count ?? 0) + 1,
      });
    });

    return Array.from(countByDiscipline.entries())
      .map(([disciplineId, { name, count }], index) => ({
        disciplineId,
        name,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
        color:
          disciplineId === "unassigned"
            ? UNASSIGNED_COLOR
            : PALETTE[index % PALETTE.length],
      }))
      .sort((a, b) => b.count - a.count);
  }, [projects]);
};
