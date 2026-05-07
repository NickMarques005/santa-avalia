import { lazy } from "react";
import { Outlet, RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";

const FilesStructure    = lazy(() => import("@/features/desktop/subfeatures/library/files/components/FilesStructure"));
const FilesOverviewPage = lazy(() => import("@/features/desktop/subfeatures/library/files/pages/FilesOverviewPage"));
const MyFilesPage       = lazy(() => import("@/features/desktop/subfeatures/library/files/pages/MyFilesPage"));
const EventFilesPage    = lazy(() => import("@/features/desktop/subfeatures/library/files/pages/EventFilesPage"));
const RepositoryPage    = lazy(() => import("@/features/desktop/subfeatures/library/files/pages/RepositoryFilePage"));

const FilesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_FILES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      { index: true,         element: <FilesStructure><FilesOverviewPage /></FilesStructure> },
      { path: "meus",        element: <FilesStructure><MyFilesPage /></FilesStructure> },
      { path: "eventos",     element: <FilesStructure><EventFilesPage /></FilesStructure> },
      { path: "repositorio", element: <FilesStructure><RepositoryPage /></FilesStructure> },
    ],
  },
];

export default FilesRoutes;