import { useNavigationHelper } from "../helper/useNavigationHelper";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";

interface NavigateParams {
  replace?: boolean;
  state?: Record<string, unknown>;
}

/** Substitui o token :evaluationId em um template path */
function fillEvaluationId(template: string, evaluationId: string) {
  const safe = encodeURIComponent(String(evaluationId));
  return template.replace(/:evaluationId/g, safe);
}

export const useEvaluationNavigation = () => {
  const { navigateTo, hardNavigateTo, openInNewTab } = useNavigationHelper();

  const navigateToEvaluationsRoot = (params?: NavigateParams) => navigateTo(CompleteEvaluationsPaths.ROOT, params);

  const navigateToMakeEvaluation =(evaluationId: string, params?: NavigateParams) => {
    const path = fillEvaluationId(CompleteEvaluationsPaths.MAKE_EVALUATION, evaluationId);
    return navigateTo(path, params);
  };

  const hardNavigateToMakeEvaluation = (evaluationId: string) => {
    const path = fillEvaluationId(CompleteEvaluationsPaths.MAKE_EVALUATION, evaluationId);
    return hardNavigateTo(path);
  };

  const navigateToViewEvaluation = (evaluationId: string, params?: NavigateParams) => {
    const path = fillEvaluationId(CompleteEvaluationsPaths.EVALUATION_DETAIL, evaluationId);
    return navigateTo(path, params);
  };

  const navigateToEvaluationResults = (evaluationId: string, params?: NavigateParams) => {
    const path = fillEvaluationId(CompleteEvaluationsPaths.EVALUATION_RESULTS, evaluationId);
    return navigateTo(path, params);
  };

  const openEvaluationResultsInNewTab = (evaluationId: string) => {
    const path = fillEvaluationId(CompleteEvaluationsPaths.EVALUATION_RESULTS, evaluationId);
    return openInNewTab(path);
  };

  return {
    navigateToEvaluationsRoot,
    navigateToMakeEvaluation,
    hardNavigateToMakeEvaluation,
    navigateToViewEvaluation,
    navigateToEvaluationResults,
    openEvaluationResultsInNewTab,
  };
};

export type UseEvaluationNavigation = ReturnType<typeof useEvaluationNavigation>;
export default useEvaluationNavigation;
