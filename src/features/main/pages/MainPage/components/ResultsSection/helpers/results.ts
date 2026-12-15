import { CriterionAverage, GradedProject, ResultsCriterion, ResultsProject } from "../types";

const gradeFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export const formatGrade = (value: number) => gradeFormatter.format(value);

// Média ponderada pelos pesos dos critérios
export const weightedGrade = (project: ResultsProject, criteria: ResultsCriterion[]) => {
  const totalWeight = criteria.reduce((sum, criterion) => sum + criterion.weight, 0);
  const weighted = criteria.reduce(
    (sum, criterion) => sum + project.scores[criterion.id] * criterion.weight,
    0,
  );
  return weighted / totalWeight;
};

// Nota de cada projeto, em ordem alfabética (não existe ranking)
export const gradeProjects = (projects: ResultsProject[], criteria: ResultsCriterion[]): GradedProject[] =>
  projects
    .map((project) => ({ ...project, grade: weightedGrade(project, criteria) }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

export const averageByCriterion = (
  projects: ResultsProject[],
  criteria: ResultsCriterion[],
): CriterionAverage[] =>
  criteria.map((criterion) => ({
    ...criterion,
    average: projects.reduce((sum, project) => sum + project.scores[criterion.id], 0) / projects.length,
  }));

// Preenchimento das barras (0 a 1): o trilho começa em 7 para as diferenças
// de décimos entre as notas aparecerem na ilustração
export const barFill = (grade: number) => Math.max(0, Math.min(1, (grade - 7) / 3));
