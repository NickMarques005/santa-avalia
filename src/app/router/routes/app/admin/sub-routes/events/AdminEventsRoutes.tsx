import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import { AdminPaths, AdminManageEventPaths } from "@/shared/constants/paths/app/admin/adminPaths";

// /admin/gerenciar-eventos → lista | lixeira.
export const AdminEventsRoutes: RouteObject[] = [
  {
    path: AdminPaths.MANAGE_EVENTS,
    children: [
      { index: true, lazy: lazyPage(() => import("@/features/admin/pages/ManageEventsPage")) },
      { path: AdminManageEventPaths.BIN, lazy: lazyPage(() => import("@/features/admin/pages/ManageBinEventsPage")) },
    ],
  },
];
