import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import { AdminPaths, CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { AdminUsersRoutes } from "./users/AdminUsersRoutes";
import { AdminEventsRoutes } from "./events/AdminEventsRoutes";
import { AdminReportsRoutes } from "./reports/AdminReportsRoutes";
import { AdminSystemRoutes } from "./system/AdminSystemRoutes";
import { AdminFilesRoutes } from "./files/AdminFilesRoutes";

const AdminDashboardPage = lazy(() => import("@/features/admin/pages/AdminDashboardPage"));

// Cada área do admin tem o próprio arquivo de rotas; aqui só a raiz, o painel e a composição.
export const AdminSubRoutes: RouteObject[] = [
  { index: true, element: <Navigate to={CompleteAdminPaths.DASHBOARD} replace /> },
  { path: AdminPaths.DASHBOARD, element: <AdminDashboardPage /> },
  ...AdminUsersRoutes,
  ...AdminEventsRoutes,
  ...AdminReportsRoutes,
  ...AdminSystemRoutes,
  ...AdminFilesRoutes,
];
