import { RouteObject } from "react-router-dom";
import FormPreviewStructure from "@/features/form-builder/components/FormPreviewStructure";
import FormPreviewPage from "@/features/form-builder/pages/FormPreviewPage/FormPreviewPage";
import PreviewResponsePage from "@/features/form-builder/pages/PreviewResponsePage/PreviewResponsePage";
import { PreviewFormPaths, PreviewFormSubPaths } from "@/shared/constants/paths/app/form-builder/previewFormSubPaths";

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