import { RouteObject } from "react-router-dom";
import FormResultsPage from "@/pages/app/form-builder/FormResultPage";
import BuildFormPage from "@/pages/app/form-builder/BuildFormPage";
import FormBuilderStructure from "@/pages/app/form-builder/_shared-page-structures/FormBuilderStructure";
import { FormBuilderPaths } from "@/resources/paths/app/formBuilderPaths";

const FormBuilderRoutes: RouteObject[] = [
    {
        path: FormBuilderPaths.ROOT.replace("/", ""),
        element: <FormBuilderStructure />,
        children: [
            {
                path: FormBuilderPaths.BUILD_FORM.replace(`${FormBuilderPaths.ROOT}/`, ""),
                element: <BuildFormPage/>
            },
            {
                path: FormBuilderPaths.FORM_RESULTS.replace(`${FormBuilderPaths.ROOT}/`, ""),
                element: <FormResultsPage/>
            }
        ]
    }
];

export default FormBuilderRoutes;