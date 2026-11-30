import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { AdminPaths, AdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";

// /admin/gerenciar-usuarios → lista | lixeira | solicitações | detalhe da solicitação (páginas independentes, sem abas).
export const AdminUsersRoutes: RouteObject[] = [
  {
    path: AdminPaths.MANAGE_USERS,
    children: [
      { index: true, lazy: lazyPage(() => import("@/features/admin/pages/ManageUsersPage")) },
      { path: AdminManageUserPaths.BIN, lazy: lazyPage(() => import("@/features/admin/pages/ManageBinUsersPage")) },
      { path: AdminManageUserPaths.REQUESTS, lazy: lazyPage(() => import("@/features/admin/pages/ManageRequestsPage")) },
      { path: AdminManageUserPaths.REQUEST_DETAILS, lazy: lazyPage(() => import("@/features/admin/pages/RequestDetailsPage")) },
    ],
  },
];
