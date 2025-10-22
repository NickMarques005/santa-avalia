// src/features/desktop/sub-features/files/routes/FilesRoutes.tsx
import { RouteObject } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import { Outlet } from "react-router-dom";
import FilesStructure from "@/features/desktop/sub-features/library/files/components/FilesStructure";
import FilesOverviewPage from "@/features/desktop/sub-features/library/files/pages/FilesOverviewPage";
import MyFilesPage from "@/features/desktop/sub-features/library/files/pages/MyFilesPage";
import EventFilesPage from "@/features/desktop/sub-features/library/files/pages/EventFilesPage";
import RepositoryPage from "@/features/desktop/sub-features/library/files/pages/RepositoryPage";

const FilesRoutes: RouteObject[] = [
  {
    path: CompleteDesktopPaths.LIBRARY_FILES,
    element: (
      <ProtectedUserRoleRouteWrapper requiredRoles={["avaliador", "administrador", "gerente"]}>
        <Outlet />
      </ProtectedUserRoleRouteWrapper>
    ),
    children: [
      {
        index: true,
        element: (
          <FilesStructure>
            <FilesOverviewPage />
          </FilesStructure>
        ),
      },
      {
        path: "meus",
        element: (
          <FilesStructure>
            <MyFilesPage />
          </FilesStructure>
        ),
      },
      {
        path: "eventos",
        element: (
          <FilesStructure>
            <EventFilesPage />
          </FilesStructure>
        ),
      },
      {
        path: "repositorio",
        element: (
          <FilesStructure>
            <RepositoryPage />
          </FilesStructure>
        ),
      },
    ],
  },
];

export default FilesRoutes;