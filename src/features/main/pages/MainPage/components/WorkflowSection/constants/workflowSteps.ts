import { WorkflowStep } from "../types";

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: "event",
    numeral: "01",
    title: "Crie o evento",
    description: "Configure seu evento em minutos, com as informações básicas.",
    linkLabel: "Ver em Eventos",
    showcaseTab: "events",
  },
  {
    id: "projects",
    numeral: "02",
    title: "Cadastre os projetos",
    description: "Adicione os projetos dos alunos de forma prática.",
    linkLabel: "Ver em Projetos",
    showcaseTab: "projects",
  },
  {
    id: "form",
    numeral: "03",
    title: "Monte o formulário",
    description: "Defina os critérios, pesos e escalas de avaliação.",
    linkLabel: "Ver em Formulários",
  },
  {
    id: "evaluate",
    numeral: "04",
    title: "Avalie e consolide",
    description: "Aplique as avaliações e veja os resultados automaticamente.",
    linkLabel: "Ver em Avaliações",
    showcaseTab: "evaluations",
  },
];
