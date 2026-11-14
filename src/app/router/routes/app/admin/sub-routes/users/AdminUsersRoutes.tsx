import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { AdminPaths, AdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const ManageUsersPage = lazy(() => import("@/features/admin/pages/ManageUsersPage"));
const ManageBinUsersPage = lazy(() => import("@/features/admin/pages/ManageBinUsersPage"));
const ManageRequestsPage = lazy(() => import("@/features/admin/pages/ManageRequestsPage"));
const RequestDetailsPage = lazy(() => import("@/features/admin/pages/RequestDetailsPage"));

// /admin/gerenciar-usuarios → lista | lixeira | solicitações | detalhe da solicitação (páginas independentes, sem abas).
export const AdminUsersRoutes: RouteObject[] = [
  {
    path: AdminPaths.MANAGE_USERS,
    children: [
      { index: true, element: <ManageUsersPage /> },
      { path: AdminManageUserPaths.BIN, element: <ManageBinUsersPage /> },
      { path: AdminManageUserPaths.REQUESTS, element: <ManageRequestsPage /> },
      { path: AdminManageUserPaths.REQUEST_DETAILS, element: <RequestDetailsPage /> },
    ],
  },
];
