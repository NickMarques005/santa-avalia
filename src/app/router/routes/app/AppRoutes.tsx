import { lazyPage } from "@/app/router/helpers/lazyPage";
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

// Rotas do app autenticado
const AppRoutes: RouteObject[] = [
  {
    path: AppPaths.ROOT,
    lazy: lazyPage(() => import("@/features/app/components/AppAuthorizationShell")),
    errorElement: <NotFoundErrorPage />,
    children: [
      // Desktop
      ...DesktopRoutes,
      // Admin
      ...AdminRoutes,

      {
        path: "",
        lazy: lazyPage(() => import("@/features/app/components/AppStructure")),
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