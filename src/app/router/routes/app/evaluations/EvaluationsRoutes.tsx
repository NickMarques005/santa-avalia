import { lazyPage } from "@/app/router/helpers/lazyPage";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { EvaluationsPaths } from "@/shared/constants/paths/evaluationPaths";
import { RouteObject } from "react-router-dom";
import EvaluationEventSyncLayout from "@/app/router/route-components/EvaluationEventSyncLayout";

const EvaluationsRoutes: RouteObject[] = [
  {
    path: EvaluationsPaths.ROOT,
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true,                            lazy: lazyPage(() => import("@/features/evaluations/pages/EvaluationsOverviewPage")) },
      // Onde o usuário avalia de verdade: conta como estar no evento em andamento (presença + ciclo de vida).
      {
        element: <EvaluationEventSyncLayout />,
        children: [
          { path: EvaluationsPaths.MAKE_EVALUATION, lazy: lazyPage(() => import("@/features/evaluations/pages/MakeEvaluationPage")) },
          { path: EvaluationsPaths.EVALUATION_RESULTS, lazy: lazyPage(() => import("@/features/evaluations/pages/EvaluationResultsPage")) },
          { path: EvaluationsPaths.EVALUATION_DETAIL, lazy: lazyPage(() => import("@/features/evaluations/pages/ViewEvaluationPage")) },
        ],
      },
    ],
  },
];

export default EvaluationsRoutes;