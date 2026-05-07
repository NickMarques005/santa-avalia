import { lazy } from "react";
import { Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const FormsStructure = lazy(() => import("@/features/desktop/subfeatures/workspace/forms/components/FormsStructure"));
const FormsPage = lazy(() => import("@/features/desktop/subfeatures/workspace/forms/pages/GeneralFormsPage"));
const MyFormsPage = lazy(() => import("@/features/desktop/subfeatures/workspace/forms/pages/MyFormsPage"));
const ProjectFormsPage = lazy(() => import("@/features/desktop/subfeatures/workspace/forms/pages/ProjectFormsPage"));

const FormsRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_FORMS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <FormsStructure><FormsPage /></FormsStructure> },
      { path: "proprio", element: <FormsStructure><MyFormsPage /></FormsStructure> },
      { path: "projetos", element: <FormsStructure><ProjectFormsPage /></FormsStructure> },
    ],
  },
];

export default FormsRoutes;