import { lazy } from "react";
import { Navigate, RouteObject } from "react-router-dom";
import { CompleteAppPaths, default as AppPaths } from "@/shared/constants/paths/app/appPaths";
import NotFoundErrorPage from "@/features/error/pages/NotFoundPage";
import DesktopRoutes from "./desktop/DesktopRoutes";
import AdminRoutes from "./admin/AdminRoutes";
import EventRoutes from "./event/EventRoutes";
import FormBuilderRoutes from "./form-builder/FormBuilderRoutes";
import EvaluationRoutes from "./evaluations/EvaluationsRoutes";
import SettingsRoutes from "./settings/SettingsRoutes";
import NotificationRoutes from "./notifications/NotificationRoutes";
import { HomeRoutes } from "./home/HomeRoutes";

const AppAuthorizationShell = lazy(() => import("@/features/app/components/AppAuthorizationShell"));
const AppPageStructure = lazy(() => import("@/features/app/components/AppStructure"));

// Rotas do app autenticado
const AppRoutes: RouteObject[] = [
  {
    path: AppPaths.ROOT,
    element: <AppAuthorizationShell />,
    errorElement: <NotFoundErrorPage />,
    children: [
      // Desktop
      ...DesktopRoutes,
      // Admin
      ...AdminRoutes,

      {
        path: "",
        element: <AppPageStructure/>,
        children: [
          // redirecionamento inicial do /app para /app/home
          { index: true, element: <Navigate to={CompleteAppPaths.HOME} replace /> },
          ...HomeRoutes,
          ...EventRoutes,
          ...FormBuilderRoutes,
          ...EvaluationRoutes,
          ...NotificationRoutes,
          ...SettingsRoutes,
        ],
      },
    ],
  },
];

export default AppRoutes;