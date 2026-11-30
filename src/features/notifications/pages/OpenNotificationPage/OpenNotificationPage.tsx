import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import RouteLoadingFallback from "@/app/router/route-components/RouteLoadingFallback";
import { CompleteAppPaths } from "@/shared/constants/paths/app/appPaths";
import { resolveNotificationRoute } from "@/features/notifications/helpers/resolveNotificationRoute";
import { useGetNotificationById } from "@/features/notifications/services/useGetNotificationById.api";
import { useMarkNotificationRead } from "@/features/notifications/services/useMarkNotificationRead.api";

/**
 * Destino do clique no Web Push (`/app/notificacoes/abrir/:id`). O push só carrega o id da
 * notificação — o destino real é resolvido aqui com `resolveNotificationRoute`, a mesma fonte
 * de verdade do clique no card do popover (o back não replica o mapa tipo → rota).
 */
const OpenNotificationPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isError } = useGetNotificationById(id);
  const { mutate: markAsRead } = useMarkNotificationRead();
  const handledRef = useRef(false);

  const notification = data?.data;

  useEffect(() => {
    if (!notification || handledRef.current) return;
    handledRef.current = true;

    if (!notification.read) markAsRead(notification.id);

    const route = resolveNotificationRoute(notification);
    if (route?.type === "internal") {
      navigate(route.path, { replace: true, state: route.state });
    } else if (route?.type === "external") {
      window.location.replace(route.url);
    } else {
      navigate(CompleteAppPaths.HOME, { replace: true });
    }
  }, [notification, markAsRead, navigate]);

  // Notificação removida/inexistente ou de outro usuário: cai na home em vez de ficar em branco.
  useEffect(() => {
    if (isError) navigate(CompleteAppPaths.HOME, { replace: true });
  }, [isError, navigate]);

  return <RouteLoadingFallback />;
};

export default OpenNotificationPage;
