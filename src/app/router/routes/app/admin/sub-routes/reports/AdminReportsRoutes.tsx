import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { AdminPaths, AdminManageReportPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const ManageReportsPage = lazy(() => import("@/features/admin/pages/ManageReportsPage"));
const ManageBinReportsPage = lazy(() => import("@/features/admin/pages/ManageBinReportsPage"));

// /admin/gerenciar-relatorios → lista | lixeira.
export const AdminReportsRoutes: RouteObject[] = [
  {
    path: AdminPaths.MANAGE_REPORTS,
    children: [
      { index: true, element: <ManageReportsPage /> },
      { path: AdminManageReportPaths.BIN, element: <ManageBinReportsPage /> },
    ],
  },
];
