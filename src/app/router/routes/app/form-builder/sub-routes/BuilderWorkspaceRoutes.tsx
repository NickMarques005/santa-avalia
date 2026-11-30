import { lazyPage } from "@/app/router/helpers/lazyPage";
import {  RouteObject } from "react-router-dom";
import { BuildFormSubPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";

const BuilderWorkspaceRoutes: RouteObject = {
  lazy: lazyPage(() => import("@/features/form-builder/components/FormBuilderWorkspaceStructure")),
  children: [
    {
      index: true,
      lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormMainPage")),
    },
    {
      path: BuildFormSubPaths.TEMPLATES,
      lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormTemplatesPage")),
    },
    {
      path: BuildFormSubPaths.RECENT,
      lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormRecentPage")),
    },
    {
      path: BuildFormSubPaths.SETTINGS,
      lazy: lazyPage(() => import("@/features/form-builder/pages/BuildFormSettingsPage")),
    },
  ],
};

export default BuilderWorkspaceRoutes;