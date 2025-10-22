import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import MyActivitiesPage from "@/features/desktop/sub-features/activities/my-activities/pages/MyActivitiesPage";
import MyActivitiesStructure from "@/features/desktop/sub-features/activities/my-activities/components/MyActivitiesStructure";

const MyActivitiesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.ACTIVITIES_MY_ACTIVITIES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <MyActivitiesStructure />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      {
        index: true,
        element: <MyActivitiesPage />,
      },
    ],
  },
];

export default MyActivitiesRoutes;