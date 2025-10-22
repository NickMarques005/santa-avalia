// DesktopRoutes.tsx
import { Navigate, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths, DesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

import DesktopPageStructure from "@/features/desktop/components/DesktopStructure/component";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { LibraryRoutes } from "./sub-routes/library/LibraryRoutes";
import { StaticRoutes } from "./sub-routes/StaticRoutes";
import { WorkspaceRoutes } from "./sub-routes/workspace/WorkspaceRoutes";
import { ActivitiesRoutes } from "./sub-routes/activities/ActivitiesRoutes";

const DesktopRoutes: RouteObject[] = [
  {
    path: DesktopPaths.ROOT,
    element: <DesktopPageStructure />,
    errorElement: <NotFoundErrorPage />,
    children: [
      {
        index: true,
        element: <Navigate to={CompleteDesktopPaths.WORKSPACE_MY_EVENTS} replace />,
      },
      ...WorkspaceRoutes,
      ...LibraryRoutes,
      ...ActivitiesRoutes,
      ...StaticRoutes,
    ],
  },
];

export default DesktopRoutes;