import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import { AdminPaths, AdminFilesPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const AdminFilesStructure = lazy(() => import("@/features/admin/components/AdminFilesStructure"));
const AdminFilesOverviewPage = lazy(() => import("@/features/admin/pages/files/AdminFilesOverviewPage"));
const AdminFilesBrowsePage = lazy(() => import("@/features/admin/pages/files/AdminFilesBrowsePage"));
const AdminFilesOrphansPage = lazy(() => import("@/features/admin/pages/files/AdminFilesOrphansPage"));

// /admin/arquivos → Visão geral | Navegar | Sem uso (abas da AdminFilesStructure, cada uma uma página).
export const AdminFilesRoutes: RouteObject[] = [
  {
    path: AdminPaths.FILES,
    element: <AdminFilesStructure />,
    children: [
      { index: true, element: <Navigate to={AdminFilesPaths.OVERVIEW} replace /> },
      { path: AdminFilesPaths.OVERVIEW, element: <AdminFilesOverviewPage /> },
      { path: AdminFilesPaths.BROWSE, element: <AdminFilesBrowsePage /> },
      { path: AdminFilesPaths.ORPHANS, element: <AdminFilesOrphansPage /> },
    ],
  },
];
