import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { PreviewFormPaths, PreviewFormSubPaths } from "@/shared/constants/paths/app/form-builder/previewFormSubPaths";

const FormPreviewStructure = lazy(() => import("@/features/form-builder/components/FormPreviewStructure"));
const FormPreviewPage = lazy(() => import("@/features/form-builder/pages/FormPreviewPage/FormPreviewPage"));
const PreviewResponsePage = lazy(() => import("@/features/form-builder/pages/PreviewResponsePage/PreviewResponsePage"));

const FormPreviewRoutes: RouteObject = {
  path: PreviewFormPaths.ROOT,  // preview
  element: <FormPreviewStructure />,
  children: [
    {
      index: true,
      element: <FormPreviewPage />,
    },
    {
      path: PreviewFormSubPaths.RESPONSE, // response
      element: <PreviewResponsePage />,
    },
  ],
};

export default FormPreviewRoutes;