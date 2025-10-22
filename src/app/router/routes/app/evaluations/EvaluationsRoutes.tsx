import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import EvaluationResultsPage from "@/features/evaluation/pages/EvaluationResultsPage";
import InitialEvaluationPage from "@/features/evaluation/pages/InitialEvaluationPage";
import MakeEvaluationPage from "@/features/evaluation/pages/MakeEvaluationPage";
import { EvaluationsPaths } from "@/shared/constants/paths/app/evaluation/evaluationPaths";
import { RouteObject } from "react-router-dom";

const EvaluationsRoutes: RouteObject[] = [
    {
        path: EvaluationsPaths.ROOT,
        errorElement: <NotFoundErrorPage/>,
        children: [
            {
                index: true,
                element: <InitialEvaluationPage />
            },

            {
                path: EvaluationsPaths.MAKE_EVALUATION,
                element: <MakeEvaluationPage/>
            },
            {
                path: EvaluationsPaths.EVALUATION_RESULTS,
                element: <EvaluationResultsPage/>
            }
        ]
    }
];

export default EvaluationsRoutes;