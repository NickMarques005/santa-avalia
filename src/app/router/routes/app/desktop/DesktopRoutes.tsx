import { lazyPage } from "@/app/router/helpers/lazyPage";
import { CompleteDesktopPaths, DesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { LibraryRoutes } from "./sub-routes/library/LibraryRoutes";
import { WorkspaceRoutes } from "./sub-routes/workspace/WorkspaceRoutes";
import { ActivitiesRoutes } from "./sub-routes/activities/ActivitiesRoutes";
import { Navigate, RouteObject } from "react-router-dom";

const DesktopRoutes: RouteObject[] = [
  {
    path: DesktopPaths.ROOT,
    lazy: lazyPage(() => import("@/features/desktop/components/DesktopStructure/DesktopStructure")),
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true, element: <Navigate to={CompleteDesktopPaths.WORKSPACE_MY_EVENTS} replace /> },
      ...WorkspaceRoutes,
      ...LibraryRoutes,
      ...ActivitiesRoutes,
    ],
  },
];

export default DesktopRoutes;