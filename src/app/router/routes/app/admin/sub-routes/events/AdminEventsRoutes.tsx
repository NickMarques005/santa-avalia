import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import { AdminPaths, AdminManageEventPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const ManageEventsPage = lazy(() => import("@/features/admin/pages/ManageEventsPage"));
const ManageBinEventsPage = lazy(() => import("@/features/admin/pages/ManageBinEventsPage"));

// /admin/gerenciar-eventos → lista | lixeira.
export const AdminEventsRoutes: RouteObject[] = [
  {
    path: AdminPaths.MANAGE_EVENTS,
    children: [
      { index: true, element: <ManageEventsPage /> },
      { path: AdminManageEventPaths.BIN, element: <ManageBinEventsPage /> },
    ],
  },
];
