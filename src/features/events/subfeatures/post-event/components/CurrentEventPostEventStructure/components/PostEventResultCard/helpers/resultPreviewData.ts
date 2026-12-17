import type { AwardsList } from "@/features/awards/types/award.types";
import type { ResultPreviewAward, ResultPreviewProject } from "../components/ResultPreviewIllustration";

const PREVIEW_PROJECTS = 5;
/** Só um destaque: o detalhe da premiação está na seção logo abaixo. */
const PREVIEW_AWARDS = 1;

/** "AcessaFácil — App de Acessibilidade" vira "AcessaFácil". */
const shortProjectName = (name: string) => name.split(" — ")[0].trim() || name;

// Dados da prévia vêm da premiação: `candidates` traz a nota consolidada (só a gestão recebe) e as disciplinas.
export const buildResultPreviewData = (
  list: AwardsList | null | undefined,
): { projects: ResultPreviewProject[]; awards: ResultPreviewAward[] } => {
  if (!list) return { projects: [], awards: [] };

  const projects = list.candidates
    .filter((candidate) => candidate.score !== null)
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
    .slice(0, PREVIEW_PROJECTS)
    .map((candidate) => ({ id: candidate.projectId, name: shortProjectName(candidate.name), score: candidate.score! }));

  const disciplineOf = (projectId: string) => {
    const disciplineId = list.candidates.find((candidate) => candidate.projectId === projectId)?.disciplineIds[0];
    return list.disciplines.find((discipline) => discipline.id === disciplineId)?.name ?? null;
  };

  const awards = list.items
    .filter((award) => award.winners.length > 0)
    .slice(0, PREVIEW_AWARDS)
    .map((award) => ({
      id: award.id,
      name: award.name,
      icon: award.icon,
      projectName: shortProjectName(award.winners[0].name),
      disciplineName: disciplineOf(award.winners[0].projectId),
    }));

  return { projects, awards };
};
