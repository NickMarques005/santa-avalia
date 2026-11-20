import React from "react";
import type { PresentationProjectResult } from "@/features/presentations/types/presentation.types";
import ProjectRankingRow from "./ProjectRankingRow";
import { rankingGapOf } from "./rankingGap";
import styles from "./ProjectRanking.module.scss";

interface ProjectRankingProps {
  /** Página do ranking (só projetos com nota, já ordenados pela posição). */
  projects: PresentationProjectResult[];
  maxGrade: number;
  busy?: boolean;
}

type RankedProject = PresentationProjectResult & { position: number; grade: number };
const isRanked = (project: PresentationProjectResult): project is RankedProject =>
  project.position !== null && project.grade !== null;

// Ranking só de leitura: pódio em destaque (medalha, diferença para o vizinho) e o resto compacto. O detalhe de
// cada projeto (formulários, avaliações) fica em "Projetos que participaram".
const ProjectRanking: React.FC<ProjectRankingProps> = ({ projects, maxGrade, busy = false }) => {
  const ranked = projects.filter(isRanked);
  return (
    <ol className={styles.ranking} aria-busy={busy}>
      {ranked.map((project, index) => (
        <ProjectRankingRow
          key={project.projectId}
          project={project}
          maxGrade={maxGrade}
          featured={project.position <= 3}
          gap={project.position <= 3 ? rankingGapOf(ranked, index) : null}
        />
      ))}
    </ol>
  );
};

export default ProjectRanking;
