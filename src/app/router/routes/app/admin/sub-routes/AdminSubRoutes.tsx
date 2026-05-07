import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import {
  AdminPaths,
  AdminManageUserPaths,
  CompleteAdminPaths,
} from "@/shared/constants/paths/app/admin/adminPaths";
import UserInvitationDetailsPage from "@/features/admin/pages/UserInvitationDetailsPage";

const AdminDashboardPage = lazy(
  () => import("@/features/admin/pages/AdminDashboardPage"),
);
const ManageUsersPage = lazy(
  () => import("@/features/admin/pages/ManageUsersPage"),
);
const ManageBinUsersPage = lazy(
  () => import("@/features/admin/pages/ManageBinUsersPage/ManageBinUsersPage"),
);
const ManageUserInvitationsPage = lazy(
  () => import("@/features/admin/pages/ManageUserInvitationsPage"),
);
const ManageEventsPage = lazy(
  () => import("@/features/admin/pages/ManageEventsPage"),
);
const AdminLogsPage = lazy(
  () => import("@/features/admin/pages/AdminLogsPage"),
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
    path: `${AdminPaths.MANAGE_USERS}/${AdminManageUserPaths.INVITATIONS}`,
    element: <ManageUserInvitationsPage />,
  },
  {
    path: `${AdminPaths.MANAGE_USERS}/${AdminManageUserPaths.INVITATION_DETAILS}`,
    element: <UserInvitationDetailsPage />,
  },
  {
    path: AdminPaths.MANAGE_EVENTS,
    element: <ManageEventsPage />,
  },
  {
    path: AdminPaths.ACTIVITY_LOGS,
    element: <AdminLogsPage />,
  },
];
