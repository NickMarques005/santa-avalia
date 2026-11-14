import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import {
  AdminPaths,
  AdminSystemPaths,
  ADMIN_SYSTEM_LOGS_PATH,
} from "@/shared/constants/paths/app/admin/adminPaths";

const AdminSystemStructure = lazy(() => import("@/features/admin/components/AdminSystemStructure"));
const AdminSystemHealthPage = lazy(() => import("@/features/admin/pages/system/AdminSystemHealthPage"));
const AdminSystemLogsPage = lazy(() => import("@/features/admin/pages/system/AdminSystemLogsPage"));

// /admin/sistema → Saúde | Logs (abas da AdminSystemStructure, cada uma uma página).
export const AdminSystemRoutes: RouteObject[] = [
  {
    path: AdminPaths.SYSTEM,
    element: <AdminSystemStructure />,
    children: [
      { index: true, element: <Navigate to={AdminSystemPaths.HEALTH} replace /> },
      { path: AdminSystemPaths.HEALTH, element: <AdminSystemHealthPage /> },
      { path: AdminSystemPaths.LOGS, element: <AdminSystemLogsPage /> },
    ],
  },
  {
    // Rota antiga da página de Logs: evita quebrar favoritos.
    path: "logs-atividades",
    element: <Navigate to={ADMIN_SYSTEM_LOGS_PATH} replace />,
  },
];
