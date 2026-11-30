import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import FormPreviewRoutes from "./FormPreviewRoutes";
import BuilderWorkspaceRoutes from "./BuilderWorkspaceRoutes";

const CurrentFormStructure = lazy(() => import("@/features/form-builder/components/CurrentFormStructure"));

const BuilderCurrentFormRoutes: RouteObject = {
  element: <CurrentFormStructure />,
  children: [
    BuilderWorkspaceRoutes,
    FormPreviewRoutes,
  ],
};

export default BuilderCurrentFormRoutes;