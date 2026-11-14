import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "../../../../protected/ProtectedUserRoleRouteWrapper";
import MyEventRoutes from "./my-events/MyEventRoutes";
import MyPresentationRoutes from "./my-presentations/MyPresentationRoutes";

const MyEvaluationsPage = lazy(() => import("@/features/desktop/subfeatures/workspace/my-evaluations/pages/MyEvaluationsPage"));

export const WorkspaceRoutes: RouteObject[] = [
  ...MyEventRoutes,
  ...MyPresentationRoutes,
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <MyEvaluationsPage />
      </ProtectedUserRoleRouteWrapper>
    ),
  },
];