import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import TasksStructure from "@/features/desktop/sub-features/activities/tasks/components/TasksStructure";
import TasksOverviewPage from "@/features/desktop/sub-features/activities/tasks/pages/OverviewTasksPage";
import MyTasksPage from "@/features/desktop/sub-features/activities/tasks/pages/MyTasksPage";
import EventTasksPage from "@/features/desktop/sub-features/activities/tasks/pages/EventTasksPage";

const TasksRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.ACTIVITIES_TASKS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <TasksStructure />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      {
        index: true,
        element: <TasksOverviewPage />,
      },
      {
        path: "meus",
        element: (
            <MyTasksPage />
        ),
      },
      {
        path: "eventos",
        element: (
          <EventTasksPage />
        ),
      },
    ],
  },
];

export default TasksRoutes;