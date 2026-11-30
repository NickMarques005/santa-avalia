import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { PreviewFormPaths, PreviewFormSubPaths } from "@/shared/constants/paths/app/form-builder/previewFormSubPaths";

const FormPreviewRoutes: RouteObject = {
  path: PreviewFormPaths.ROOT,  // preview
  lazy: lazyPage(() => import("@/features/form-builder/components/FormPreviewStructure")),
  children: [
    {
      index: true,
      lazy: lazyPage(() => import("@/features/form-builder/pages/FormPreviewPage/FormPreviewPage")),
    },
    {
      path: PreviewFormSubPaths.RESPONSE, // response
      lazy: lazyPage(() => import("@/features/form-builder/pages/PreviewResponsePage/PreviewResponsePage")),
    },
  ],
};

export default FormPreviewRoutes;