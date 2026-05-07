import { RouteObject } from "react-router-dom";
import CurrentFormStructure from "@/features/form-builder/components/CurrentFormStructure";
import FormPreviewRoutes from "./FormPreviewRoutes";
import BuilderWorkspaceRoutes from "./BuilderWorkspaceRoutes";

const BuilderCurrentFormRoutes: RouteObject = {
  element: <CurrentFormStructure />,
  children: [
    BuilderWorkspaceRoutes,
    FormPreviewRoutes,
  ],
};

export default BuilderCurrentFormRoutes;