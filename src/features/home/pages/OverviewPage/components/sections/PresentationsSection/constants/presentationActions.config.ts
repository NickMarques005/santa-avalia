import type { IconType } from "react-icons";
import { LuAlarmClock, LuClipboardPen, LuHand, LuRefreshCw, LuSettings2, LuUserPlus } from "react-icons/lu";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { formatCount } from "@/shared/utils/string/pluralize";
import type { HomePresentationAction, HomePresentationActionKind, HomeReadinessKey } from "../types";

export type ActionTone = "danger" | "primary" | "info" | "warning" | "neutral";

interface ActionConfig {
  icon: IconType;
  tone: ActionTone;
  verb: string;
  title: (count: number) => string;
}

export const PRESENTATION_ACTION_CONFIG: Record<HomePresentationActionKind, ActionConfig> = {
  overdue: {
    icon: LuAlarmClock,
    tone: "danger",
    verb: "Avaliar",
    title: (n) => `${formatCount(n, "avaliação atrasada", "avaliações atrasadas")}`,
  },
  evaluate: {
    icon: LuClipboardPen,
    tone: "primary",
    verb: "Avaliar",
    title: (n) => `${formatCount(n, "avaliação para fazer", "avaliações para fazer")}`,
  },
  claim: {
    icon: LuHand,
    tone: "info",
    verb: "Ver vagas",
    title: (n) => `${formatCount(n, "vaga aberta", "vagas abertas")} para avaliar`,
  },
  unassigned: {
    icon: LuUserPlus,
    tone: "warning",
    verb: "Designar",
    title: (n) => `${formatCount(n, "projeto sem avaliador", "projetos sem avaliador")}`,
  },
  outdated_forms: {
    icon: LuRefreshCw,
    tone: "warning",
    verb: "Atualizar",
    title: (n) => `${formatCount(n, "formulário desatualizado", "formulários desatualizados")}`,
  },
  setup: {
    icon: LuSettings2,
    tone: "neutral",
    verb: "Configurar",
    title: () => "Configuração incompleta",
  },
};

/** Destino de cada ação: a avaliação direto quando é uma só, senão a aba certa da apresentação. */
export function getPresentationActionPath(action: HomePresentationAction): string {
  if ((action.kind === "evaluate" || action.kind === "overdue") && action.evaluationId) {
    return makeEvaluationPath(action.evaluationId);
  }
  const tab = action.kind === "outdated_forms" || action.kind === "setup" || action.kind === "unassigned" ? "recursos" : "geral";
  return presentationPath(action.presentationId, tab);
}

export const makeEvaluationPath = (evaluationId: string) =>
  CompleteEvaluationsPaths.MAKE_EVALUATION.replace(":evaluationId", evaluationId);

export const READINESS_LABEL: Record<HomeReadinessKey, string> = {
  projects: "Projetos cadastrados",
  forms: "Formulários vinculados",
  evaluators: "Avaliadores definidos",
};
