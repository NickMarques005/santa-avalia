import { lazy } from "react";
import { Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const OverviewFormsPage = lazy(
  () => import("@/features/desktop/subfeatures/workspace/forms/pages/OverviewFormsPage"),
);

const FormRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_FORMS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [{ index: true, element: <OverviewFormsPage /> }],
  },
];

export default FormRoutes;