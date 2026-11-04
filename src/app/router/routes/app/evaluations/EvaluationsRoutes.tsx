import { lazy } from "react";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { EvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import { RouteObject } from "react-router-dom";
import EvaluationEventSyncLayout from "@/app/router/route-components/EvaluationEventSyncLayout";

const EvaluationsOverviewPage = lazy(() => import("@/features/evaluations/pages/EvaluationsOverviewPage"));
const MakeEvaluationPage     = lazy(() => import("@/features/evaluations/pages/MakeEvaluationPage"));
const EvaluationResultsPage  = lazy(() => import("@/features/evaluations/pages/EvaluationResultsPage"));
const ViewEvaluationPage     = lazy(() => import("@/features/evaluations/pages/ViewEvaluationPage"));

const EvaluationsRoutes: RouteObject[] = [
  {
    path: EvaluationsPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                            element: <EvaluationsOverviewPage /> },
      // Onde o usuário avalia de verdade: conta como estar no evento em andamento (presença + ciclo de vida).
      {
        element: <EvaluationEventSyncLayout />,
        children: [
          { path: EvaluationsPaths.MAKE_EVALUATION, element: <MakeEvaluationPage /> },
          { path: EvaluationsPaths.EVALUATION_RESULTS, element: <EvaluationResultsPage /> },
          { path: EvaluationsPaths.EVALUATION_DETAIL, element: <ViewEvaluationPage /> },
        ],
      },
    ],
  },
];

export default EvaluationsRoutes;