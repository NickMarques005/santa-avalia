import { RouteObject } from "react-router-dom";
import FormResultsPage from "@/features/form-builder/pages/FormResultPage";
import BuildFormPage from "@/features/form-builder/pages/BuildFormPage";
import FormBuilderStructure from "@/features/form-builder/components/FormBuilderStructure";
import { FormBuilderPaths } from "@/resources/paths/app/formBuilderPaths";
import { NotFoundErrorPage } from "@/features/error/pages/NotFoundPage";

const FormBuilderRoutes: RouteObject[] = [
    {
        path: FormBuilderPaths.ROOT.replace("/", ""),
        element: <FormBuilderStructure />,
        errorElement: <NotFoundErrorPage/>,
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