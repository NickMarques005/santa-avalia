import { BASE_APP_PATH } from "@/shared/constants/paths/app/appPaths";


const ROOT = "avaliacoes";

export const EvaluationsPaths = {
  ROOT,
  MAKE_EVALUATION: "avaliar/:evaluationId",
  EVALUATION_RESULTS: "resultados/:evaluationId",
  // Avaliação individual, desacoplada do namespace do evento. Segmento de 1
  // nível só — não colide com avaliar/:id nem resultados/:id (2 níveis).
  EVALUATION_DETAIL: ":evaluationId",
} as const;

type EvaluationsPathKey = keyof typeof EvaluationsPaths;

/**
 * CompleteEvaluationsPaths: caminhos completos com leading slash
 * Ex: CompleteEvaluationsPaths.MAKE_EVALUATION -> "/app/avaliacoes/avaliar"
 */
export const CompleteEvaluationsPaths: Record<EvaluationsPathKey, string> = Object.fromEntries(
  Object.entries(EvaluationsPaths).map(([key, value]) => {
    if (key === "ROOT") return [key, `${BASE_APP_PATH}/${ROOT}`];
    return [key, `${BASE_APP_PATH}/${ROOT}/${value}`];
  })
) as Record<EvaluationsPathKey, string>;

export default {
  EvaluationsPaths,
  CompleteEvaluationsPaths,
};
