// src/features/desktop/routes/WorkspaceRoutes.tsx
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "../../../../protected/ProtectedUserRoleRouteWrapper";
import MyEvaluationsPage from "@/features/desktop/sub-features/workspace/my-evaluations/pages/MyEvaluationsPage";
import FormsRoutes from "./forms/FormRoutes";
import MyEventRoutes from "./my-events/MyEventRoutes";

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
