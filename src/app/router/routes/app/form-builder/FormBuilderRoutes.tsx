import { RouteObject } from "react-router-dom";
import FormResultsPage from "@/features/form-builder/pages/FormResultPage";
import BuildFormPage from "@/features/form-builder/pages/BuildFormPage";
import { FormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import InitialFormBuilderPage from "@/features/form-builder/pages/InitialFormBuilderPage";
import FormFrameStructure from "@/features/form-builder/components/FormFrameStructure";

const FormBuilderRoutes: RouteObject[] = [
    {
        path: FormBuilderPaths.ROOT,
        element: <FormFrameStructure />,
        errorElement: <NotFoundErrorPage/>,
        children: [
            {
                index: true,
                element: <InitialFormBuilderPage />
            },
            {
                path: FormBuilderPaths.BUILD_FORM,
                element: <BuildFormPage/>
            },
            {
                path: FormBuilderPaths.FORM_RESULTS,
                element: <FormResultsPage/>
            }
        ]
    }
];

export default FormBuilderRoutes;