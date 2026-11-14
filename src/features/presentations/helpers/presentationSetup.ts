import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";

export type PresentationSetupStepId = "projects" | "forms" | "evaluators" | "period";
export type PresentationSetupLevel = "required" | "recommended" | "optional";

export interface PresentationSetupStep {
  id: PresentationSetupStepId;
  label: string;
  description: string;
  level: PresentationSetupLevel;
  done: boolean;
}

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// Etapas de preparo, derivadas do que já existe. As obrigatórias espelham o `assertReadyToStart` do backend
// (ao menos um projeto, todo projeto com formulário) — o botão Iniciar usa o mesmo cálculo.
export const getPresentationSetupSteps = (
  presentation: Presentation,
  projects: PresentationProject[],
): PresentationSetupStep[] => {
  const withoutForm = projects.filter((p) => !p.formIds?.length).length;
  const participantCount = presentation.participants?.length ?? presentation.participantIds.length;

  return [
    {
      id: "projects",
      label: "Adicionar projetos",
      description: projects.length
        ? `${plural(projects.length, "projeto adicionado", "projetos adicionados")}.`
        : "Os trabalhos que serão apresentados e avaliados.",
      level: "required",
      done: projects.length > 0,
    },
    {
      id: "forms",
      label: "Vincular formulários",
      description:
        projects.length === 0
          ? "Cada projeto precisa de ao menos um formulário."
          : withoutForm > 0
            ? `Falta vincular em ${plural(withoutForm, "projeto", "projetos")}.`
            : "Todos os projetos têm formulário.",
      level: "required",
      done: projects.length > 0 && withoutForm === 0,
    },
    {
      id: "evaluators",
      label: "Adicionar avaliadores",
      description:
        participantCount > 1
          ? `${plural(participantCount, "membro avalia", "membros avaliam")} os projetos.`
          : "Adicione membros ou envie o link de avaliador externo.",
      level: "recommended",
      done: participantCount > 1,
    },
    {
      id: "period",
      label: "Definir período",
      description: presentation.period?.startDate
        ? "Data registrada — o início continua manual."
        : "Só para organizar; o início continua manual.",
      level: "optional",
      done: !!presentation.period?.startDate,
    },
  ];
};

/** Motivo de não poder iniciar ainda (null = pronta). */
export const getPresentationStartBlocker = (projects: PresentationProject[]): string | null => {
  if (projects.length === 0) return "Adicione ao menos um projeto.";
  const withoutForm = projects.filter((p) => !p.formIds?.length).length;
  if (withoutForm > 0) return `Vincule um formulário a ${plural(withoutForm, "projeto", "projetos")}.`;
  return null;
};
