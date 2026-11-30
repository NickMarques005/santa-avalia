import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import { AdminPaths, AdminFilesPaths } from "@/shared/constants/paths/app/admin/adminPaths";

// /admin/arquivos → Visão geral | Navegar | Sem uso (abas da AdminFilesStructure, cada uma uma página).
export const AdminFilesRoutes: RouteObject[] = [
  {
    path: AdminPaths.FILES,
    lazy: lazyPage(() => import("@/features/admin/components/AdminFilesStructure")),
    children: [
      { index: true, element: <Navigate to={AdminFilesPaths.OVERVIEW} replace /> },
      { path: AdminFilesPaths.OVERVIEW, lazy: lazyPage(() => import("@/features/admin/pages/files/AdminFilesOverviewPage")) },
      { path: AdminFilesPaths.BROWSE, lazy: lazyPage(() => import("@/features/admin/pages/files/AdminFilesBrowsePage")) },
      { path: AdminFilesPaths.ORPHANS, lazy: lazyPage(() => import("@/features/admin/pages/files/AdminFilesOrphansPage")) },
    ],
  },
];
