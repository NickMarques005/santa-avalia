import { lazy, Suspense } from "react";
import { CompleteDesktopPaths, DesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import { LibraryRoutes } from "./sub-routes/library/LibraryRoutes";
import { StaticRoutes } from "./sub-routes/StaticRoutes";
import { WorkspaceRoutes } from "./sub-routes/workspace/WorkspaceRoutes";
import { ActivitiesRoutes } from "./sub-routes/activities/ActivitiesRoutes";
import { Navigate, RouteObject } from "react-router-dom";
import ContentLoader from "@/shared/components/feedback/loader/ContentLoader";
import RouteLoadingFallback from "@/app/router/route-components/RouteLoadingFallback";

const DesktopPageStructure = lazy(() => import("@/features/desktop/components/DesktopStructure/DesktopStructure"));

const DesktopRoutes: RouteObject[] = [
  {
    path: DesktopPaths.ROOT,
    element: (
      <Suspense fallback={<RouteLoadingFallback><ContentLoader /></RouteLoadingFallback>}>
        <DesktopPageStructure />
      </Suspense>
    ),
    errorElement: <NotFoundErrorPage />,
    children: [
      { index: true, element: <Navigate to={CompleteDesktopPaths.WORKSPACE_MY_EVENTS} replace /> },
      ...WorkspaceRoutes,
      ...LibraryRoutes,
      ...ActivitiesRoutes,
      ...StaticRoutes,
    ],
  },
];

export default DesktopRoutes;