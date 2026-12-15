import { ResultsAward, ResultsCriterion, ResultsEvent, ResultsProject } from "../types";
import { averageByCriterion, gradeProjects } from "../helpers/results";

// Ano corrente, para a ilustração nunca mostrar um evento "velho"
const YEAR = new Date().getFullYear();

// Fonte única da ilustração: premiação, página pública e as três folhas leem daqui.
// Evento conhecido e temas de projeto comuns em feiras, sem nada muito específico
export const RESULTS_EVENT: ResultsEvent = {
  name: `Feira de Ciências ${YEAR}`,
  slug: `feira-de-ciencias-${YEAR}`,
  evaluators: 5,
  scaleMax: 10,
};

export const RESULTS_CRITERIA: ResultsCriterion[] = [
  { id: "innovation", label: "Inovação", weight: 3 },
  { id: "methodology", label: "Metodologia", weight: 3 },
  { id: "presentation", label: "Apresentação", weight: 2 },
  { id: "clarity", label: "Clareza", weight: 2 },
];

const project = (name: string, innovation: number, methodology: number, presentation: number, clarity: number): ResultsProject => ({
  name,
  scores: { innovation, methodology, presentation, clarity },
});

const RESULTS_PROJECTS: ResultsProject[] = [
  project("Energia Renovável", 9.6, 9.2, 9.5, 9.3),
  project("Reciclagem Inteligente", 9.0, 9.4, 8.8, 9.2),
  project("Robótica Educacional", 8.6, 8.8, 9.0, 8.8),
  project("Horta Sustentável", 8.4, 8.8, 8.6, 8.8),
  project("Tratamento de Água", 8.2, 8.6, 8.4, 8.6),
];

export const RESULTS_GRADES = gradeProjects(RESULTS_PROJECTS, RESULTS_CRITERIA);

// Premiação do evento (sem pódio nem posição): um projeto pode ganhar mais de um prêmio
export const RESULTS_AWARDS: ResultsAward[] = [
  { name: "Destaque em Inovação", icon: "trophy", projects: ["Energia Renovável"] },
  { name: "Impacto Social", icon: "star", projects: ["Reciclagem Inteligente", "Tratamento de Água"] },
  { name: "Menção honrosa", icon: "ribbon", projects: ["Horta Sustentável"] },
];

export const RESULTS_CRITERION_AVERAGES = averageByCriterion(RESULTS_PROJECTS, RESULTS_CRITERIA);
