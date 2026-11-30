import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const TasksRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.ACTIVITIES_TASKS,
    lazy: lazyPage(() => import("@/features/desktop/subfeatures/activities/tasks/components/TasksStructure"), {
      render: (TasksStructure) => (
        <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
          <TasksStructure />
        </ProtectedUserRoleRouteWrapper>
      ),
    }),
    children: [
      { index: true,    lazy: lazyPage(() => import("@/features/desktop/subfeatures/activities/tasks/pages/OverviewTasksPage")) },
      { path: "meus",   lazy: lazyPage(() => import("@/features/desktop/subfeatures/activities/tasks/pages/MyTasksPage")) },
      { path: "eventos", lazy: lazyPage(() => import("@/features/desktop/subfeatures/activities/tasks/pages/EventTasksPage")) },
    ],
  },
];

export default TasksRoutes;