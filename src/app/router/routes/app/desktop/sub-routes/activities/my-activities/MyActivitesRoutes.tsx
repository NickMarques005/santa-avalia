import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const MyActivitiesStructure = lazy(() => import("@/features/desktop/subfeatures/activities/my-activities/components/MyActivitiesStructure"));
const MyActivitiesPage      = lazy(() => import("@/features/desktop/subfeatures/activities/my-activities/pages/MyActivitiesPage"));

const MyActivitiesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.ACTIVITIES_MY_ACTIVITIES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <MyActivitiesStructure />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true, element: <MyActivitiesPage /> },
    ],
  },
];

export default MyActivitiesRoutes;