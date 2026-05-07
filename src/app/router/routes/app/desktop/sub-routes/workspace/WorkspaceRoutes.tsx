import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "../../../../protected/ProtectedUserRoleRouteWrapper";
import FormsRoutes from "./forms/FormRoutes";
import MyEventRoutes from "./my-events/MyEventRoutes";

const MyEvaluationsPage = lazy(() => import("@/features/desktop/subfeatures/workspace/my-evaluations/pages/MyEvaluationsPage"));

export const WorkspaceRoutes: RouteObject[] = [
  ...MyEventRoutes,
  {
    path: CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <MyEvaluationsPage />
      </ProtectedUserRoleRouteWrapper>
    ),
  },
  ...FormsRoutes,
];