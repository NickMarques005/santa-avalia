import EvaluationResultsPage from "@/pages/app/evaluations/EvaluationResultsPage";
import MakeEvaluationPage from "@/pages/app/evaluations/MakeEvaluationPage";
import NotFoundErrorPage from "@/pages/error/NotFoundPage";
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