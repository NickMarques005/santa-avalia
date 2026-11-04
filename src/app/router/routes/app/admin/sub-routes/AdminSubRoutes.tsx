import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import {
  AdminPaths,
  AdminManageUserPaths,
  AdminManageEventPaths,
  AdminManageReportPaths,
  CompleteAdminPaths,
  ADMIN_SYSTEM_LOGS_PATH,
} from "@/shared/constants/paths/app/admin/adminPaths";
import UserInvitationDetailsPage from "@/features/admin/pages/RequestDetailsPage";

const AdminDashboardPage = lazy(
  () => import("@/features/admin/pages/AdminDashboardPage"),
);
const ManageUsersPage = lazy(
  () => import("@/features/admin/pages/ManageUsersPage"),
);
const ManageBinUsersPage = lazy(
  () => import("@/features/admin/pages/ManageBinUsersPage/ManageBinUsersPage"),
);
const ManageRequestsPage = lazy(
  () => import("@/features/admin/pages/ManageRequestsPage"),
);
const ManageEventsPage = lazy(
  () => import("@/features/admin/pages/ManageEventsPage"),
);
const ManageBinEventsPage = lazy(
  () => import("@/features/admin/pages/ManageBinEventsPage"),
);
const ManageReportsPage = lazy(
  () => import("@/features/admin/pages/ManageReportsPage"),
);
const ManageBinReportsPage = lazy(
  () => import("@/features/admin/pages/ManageBinReportsPage"),
);
const AdminSystemPage = lazy(
  () => import("@/features/admin/pages/AdminSystemPage"),
);
const AdminFilesPage = lazy(
  () => import("@/features/admin/pages/AdminFilesPage"),
);

export const AdminSubRoutes: RouteObject[] = [
  {
    path: "",
    index: true,
    element: <Navigate to={CompleteAdminPaths.DASHBOARD} replace />,
  },
  {
    path: AdminPaths.DASHBOARD,
    element: <AdminDashboardPage />,
  },
  {
    path: AdminPaths.MANAGE_USERS,
    element: <ManageUsersPage />,
  },
  {
    path: `${AdminPaths.MANAGE_USERS}/${AdminManageUserPaths.BIN}`,
    element: <ManageBinUsersPage />,
  },
  {
    path: `${AdminPaths.MANAGE_USERS}/${AdminManageUserPaths.REQUESTS}`,
    element: <ManageRequestsPage />,
  },
  {
    path: `${AdminPaths.MANAGE_USERS}/${AdminManageUserPaths.REQUEST_DETAILS}`,
    element: <UserInvitationDetailsPage />,
  },
  {
    path: AdminPaths.MANAGE_EVENTS,
    element: <ManageEventsPage />,
  },
  {
    path: `${AdminPaths.MANAGE_EVENTS}/${AdminManageEventPaths.BIN}`,
    element: <ManageBinEventsPage />,
  },
  {
    path: AdminPaths.MANAGE_REPORTS,
    element: <ManageReportsPage />,
  },
  {
    path: `${AdminPaths.MANAGE_REPORTS}/${AdminManageReportPaths.BIN}`,
    element: <ManageBinReportsPage />,
  },
  {
    path: AdminPaths.SYSTEM,
    element: <AdminSystemPage />,
  },
  {
    // Rota antiga da página de Logs (agora uma aba do Sistema): evita quebrar favoritos.
    path: "logs-atividades",
    element: <Navigate to={ADMIN_SYSTEM_LOGS_PATH} replace />,
  },
  {
    path: AdminPaths.FILES,
    element: <AdminFilesPage />,
  },
];
