import { lazyPage } from "@/app/router/helpers/lazyPage";
import { Navigate, RouteObject } from "react-router-dom";
import {
  AdminPaths,
  AdminSystemPaths,
  ADMIN_SYSTEM_LOGS_PATH,
} from "@/shared/constants/paths/app/admin/adminPaths";

// /admin/sistema → Saúde | Logs (abas da AdminSystemStructure, cada uma uma página).
export const AdminSystemRoutes: RouteObject[] = [
  {
    path: AdminPaths.SYSTEM,
    lazy: lazyPage(() => import("@/features/admin/components/AdminSystemStructure")),
    children: [
      { index: true, element: <Navigate to={AdminSystemPaths.HEALTH} replace /> },
      { path: AdminSystemPaths.HEALTH, lazy: lazyPage(() => import("@/features/admin/pages/system/AdminSystemHealthPage")) },
      { path: AdminSystemPaths.LOGS, lazy: lazyPage(() => import("@/features/admin/pages/system/AdminSystemLogsPage")) },
    ],
  },
  {
    // Rota antiga da página de Logs: evita quebrar favoritos.
    path: "logs-atividades",
    element: <Navigate to={ADMIN_SYSTEM_LOGS_PATH} replace />,
  },
];
