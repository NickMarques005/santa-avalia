import {  RouteObject } from "react-router-dom";
import { BuildFormSubPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import FormBuilderWorkspaceStructure from "@/features/form-builder/components/FormBuilderWorkspaceStructure";
import BuildFormMainPage from "@/features/form-builder/pages/BuildFormMainPage";
import BuildFormTemplatesPage from "@/features/form-builder/pages/BuildFormTemplatesPage";
import BuildFormSettingsPage from "@/features/form-builder/pages/BuildFormSettingsPage";
import BuildFormRecentPage from "@/features/form-builder/pages/BuildFormRecentPage";

const BuilderWorkspaceRoutes: RouteObject = {
  element: <FormBuilderWorkspaceStructure />,
  children: [
    {
      index: true,
      element: <BuildFormMainPage />,
    },
    {
      path: BuildFormSubPaths.TEMPLATES,
      element: <BuildFormTemplatesPage />,
    },
    {
      path: BuildFormSubPaths.RECENT,
      element: <BuildFormRecentPage />,
    },
    {
      path: BuildFormSubPaths.SETTINGS,
      element: <BuildFormSettingsPage />,
    },
  ],
};

export default BuilderWorkspaceRoutes;