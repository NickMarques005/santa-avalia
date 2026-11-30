import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const MyActivitiesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.ACTIVITIES_MY_ACTIVITIES,
    lazy: lazyPage(() => import("@/features/desktop/subfeatures/activities/my-activities/components/MyActivitiesStructure"), {
      render: (MyActivitiesStructure) => (
        <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
          <MyActivitiesStructure />
        </ProtectedUserRoleRouteWrapper>
      ),
    }),
    children: [
      { index: true, lazy: lazyPage(() => import("@/features/desktop/subfeatures/activities/my-activities/pages/MyActivitiesPage")) },
    ],
  },
];

export default MyActivitiesRoutes;