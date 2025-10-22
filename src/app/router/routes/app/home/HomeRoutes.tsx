import { RouteObject } from "react-router-dom";
import OverviewPage from "@/features/desktop/sub-features/home/overview/pages/OverviewPage";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import AppPaths from "@/shared/constants/paths/app/appPaths";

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
