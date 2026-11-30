import { lazyPage } from "@/app/router/helpers/lazyPage";
import { RouteObject } from "react-router-dom";
import ProtectedUserRoleRouteWrapper from "@/app/router/routes/protected/ProtectedUserRoleRouteWrapper";
import AppPaths from "@/shared/constants/paths/app/appPaths";

export const NOTIFICATION_OPEN_ROUTE_PATH = `${AppPaths.NOTIFICATIONS}/abrir/:id`;

// Destino do clique no Web Push: /app/notificacoes/abrir/:id — resolve para onde a notificação leva.
// (O back monta este mesmo caminho em `pushSender.service.ts`, `NOTIFICATION_OPEN_PATH`.)
const NotificationRoutes: RouteObject[] = [
  {
    path: NOTIFICATION_OPEN_ROUTE_PATH,
    lazy: lazyPage(() => import("@/features/notifications/pages/OpenNotificationPage"), {
      render: (OpenNotificationPage) => (
        <ProtectedUserRoleRouteWrapper requiredRoles={["administrador", "gerente", "avaliador"]}>
          <OpenNotificationPage />
        </ProtectedUserRoleRouteWrapper>
      ),
    }),
  },
];

export default NotificationRoutes;
