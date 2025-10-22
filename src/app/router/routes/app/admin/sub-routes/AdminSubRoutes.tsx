import { Navigate, RouteObject } from "react-router-dom";
import { CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";

import ManageUsersPage from "@/features/admin/pages/ManageUsersPage";
import ManageEventsPage from "@/features/admin/pages/ManageEventsPage";
import AdminReportsPage from "@/features/admin/pages/AdminReportsPage";
import AdminLogsPage from "@/features/admin/pages/AdminLogsPage";

export const AdminSubRoutes: RouteObject[] = [
  {
    path: "",
    index: true,
    element: <Navigate to={CompleteAdminPaths.MANAGE_USERS} replace />,
  },
  {
    path: "gerenciar-usuários",
    element: <ManageUsersPage />,
  },
  {
    path: "gerenciar-eventos",
    element: <ManageEventsPage />,
  },
  {
    path: "relatórios-avaliações",
    element: <AdminReportsPage />,
  },
  {
    path: "logs-atividades",
    element: <AdminLogsPage />,
  },
];