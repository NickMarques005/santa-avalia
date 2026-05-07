import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const TasksStructure    = lazy(() => import("@/features/desktop/subfeatures/activities/tasks/components/TasksStructure"));
const OverviewTasksPage = lazy(() => import("@/features/desktop/subfeatures/activities/tasks/pages/OverviewTasksPage"));
const MyTasksPage       = lazy(() => import("@/features/desktop/subfeatures/activities/tasks/pages/MyTasksPage"));
const EventTasksPage    = lazy(() => import("@/features/desktop/subfeatures/activities/tasks/pages/EventTasksPage"));

const TasksRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.ACTIVITIES_TASKS,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <TasksStructure />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true,    element: <OverviewTasksPage /> },
      { path: "meus",   element: <MyTasksPage /> },
      { path: "eventos", element: <EventTasksPage /> },
    ],
  },
];

export default TasksRoutes;