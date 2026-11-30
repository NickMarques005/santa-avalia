import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import AppPaths from "@/shared/constants/paths/app/appPaths";

export const HomeRoutes: RouteObject[] = [
  {
    path: AppPaths.HOME,
    lazy: lazyPage(() => import("@/features/home/pages/OverviewPage"), {
      render: (OverviewPage) => (
        <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
          <OverviewPage />
        </ProtectedUserRoleRouteWrapper>
      ),
    }),
  },
];