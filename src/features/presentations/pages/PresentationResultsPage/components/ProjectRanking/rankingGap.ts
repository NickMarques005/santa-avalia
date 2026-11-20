import type { PresentationProjectResult } from "@/features/presentations/types/presentation.types";

export interface RankingGap {
  /** Nota do projeto − nota do vizinho (2 casas). */
  delta: number;
  neighborPosition: number;
}

/**
 * Distância para o vizinho no ranking: o 1º da lista compara com o seguinte; os demais, com o anterior
 * (1º → "+0,75 para o 2º"; 2º → "−0,75 para o 1º"). Sem vizinho com nota, não há diferença a mostrar.
 */
export const rankingGapOf = (projects: PresentationProjectResult[], index: number): RankingGap | null => {
  const project = projects[index];
  const neighbor = index === 0 ? projects[1] : projects[index - 1];
  if (!project || !neighbor || project.grade === null || neighbor.grade === null || neighbor.position === null) return null;
  return { delta: Math.round((project.grade - neighbor.grade) * 100) / 100, neighborPosition: neighbor.position };
};
