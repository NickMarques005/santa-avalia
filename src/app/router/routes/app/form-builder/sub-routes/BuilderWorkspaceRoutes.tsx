import { lazy } from "react";
import {  RouteObject } from "react-router-dom";
import { BuildFormSubPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";

const FormBuilderWorkspaceStructure = lazy(() => import("@/features/form-builder/components/FormBuilderWorkspaceStructure"));
const BuildFormMainPage = lazy(() => import("@/features/form-builder/pages/BuildFormMainPage"));
const BuildFormTemplatesPage = lazy(() => import("@/features/form-builder/pages/BuildFormTemplatesPage"));
const BuildFormSettingsPage = lazy(() => import("@/features/form-builder/pages/BuildFormSettingsPage"));
const BuildFormRecentPage = lazy(() => import("@/features/form-builder/pages/BuildFormRecentPage"));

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