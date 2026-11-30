import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import FormPreviewRoutes from "./FormPreviewRoutes";
import BuilderWorkspaceRoutes from "./BuilderWorkspaceRoutes";

const BuilderCurrentFormRoutes: RouteObject = {
  lazy: lazyPage(() => import("@/features/form-builder/components/CurrentFormStructure")),
  children: [
    BuilderWorkspaceRoutes,
    FormPreviewRoutes,
  ],
};

export default BuilderCurrentFormRoutes;