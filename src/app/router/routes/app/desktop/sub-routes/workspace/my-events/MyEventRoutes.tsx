import { lazy } from "react";
import { Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const MyEventsPage = lazy(() => import("@/features/desktop/subfeatures/workspace/my-events/pages/MyEventsPage"));

const MyEventRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_EVENTS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <MyEventsPage /> },
    ],
  },
];

export default MyEventRoutes;