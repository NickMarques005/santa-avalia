import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import AppPaths from "@/shared/constants/paths/app/appPaths";

const OverviewPage = lazy(() => import("@/features/home/pages/OverviewPage"));

export const HomeRoutes: RouteObject[] = [
  {
    path: AppPaths.HOME,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
        <OverviewPage />
      </ProtectedUserRoleRouteWrapper>
    ),
  },
];