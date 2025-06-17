import { NotFoundErrorPage } from "@/features/error/pages/NotFoundPage";
import EvaluationResultsPage from "@/features/evaluation/pages/EvaluationResultsPage";
import MakeEvaluationPage from "@/features/evaluation/pages/MakeEvaluationPage";
import { EvaluationsPaths } from "@/resources/paths/app/evaluationsPaths";
import { RouteObject } from "react-router-dom";

const EvaluationsRoutes: RouteObject[] = [
    {
        path: EvaluationsPaths.ROOT.replace("/", ""),
        errorElement: <NotFoundErrorPage/>,
        children: [
            {
                path: EvaluationsPaths.MAKE_EVALUATION.replace(`${EvaluationsPaths.ROOT}/`, ""),
                element: <MakeEvaluationPage/>
            },
            {
                path: EvaluationsPaths.EVALUATION_RESULTS.replace(`${EvaluationsPaths.ROOT}/`, ""),
                element: <EvaluationResultsPage/>
            }
        ]
    }
];

export default EvaluationsRoutes;