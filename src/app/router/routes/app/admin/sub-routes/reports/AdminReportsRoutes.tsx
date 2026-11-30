import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { AdminPaths, AdminManageReportPaths } from "@/shared/constants/paths/app/admin/adminPaths";

// /admin/gerenciar-relatorios → lista | lixeira.
export const AdminReportsRoutes: RouteObject[] = [
  {
    path: AdminPaths.MANAGE_REPORTS,
    children: [
      { index: true, lazy: lazyPage(() => import("@/features/admin/pages/ManageReportsPage")) },
      { path: AdminManageReportPaths.BIN, lazy: lazyPage(() => import("@/features/admin/pages/ManageBinReportsPage")) },
    ],
  },
];
