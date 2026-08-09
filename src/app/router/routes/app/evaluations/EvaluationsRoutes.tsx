import { lazy } from "react";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { EvaluationsPaths } from "@/shared/constants/paths/app/evaluation/evaluationPaths";
import { RouteObject } from "react-router-dom";

const EvaluationsOverviewPage = lazy(() => import("@/features/evaluations/pages/EvaluationsOverviewPage"));
const MakeEvaluationPage     = lazy(() => import("@/features/evaluations/pages/MakeEvaluationPage"));
const EvaluationResultsPage  = lazy(() => import("@/features/evaluations/pages/EvaluationResultsPage"));

const EvaluationsRoutes: RouteObject[] = [
  {
    path: EvaluationsPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                            element: <EvaluationsOverviewPage /> },
      { path: EvaluationsPaths.MAKE_EVALUATION, element: <MakeEvaluationPage /> },
      { path: EvaluationsPaths.EVALUATION_RESULTS, element: <EvaluationResultsPage /> },
    ],
  },
];

export default EvaluationsRoutes;