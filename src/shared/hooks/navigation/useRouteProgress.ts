import { useSyncExternalStore } from "react";
import { useNavigation } from "react-router-dom";
import { routeProgressStore } from "@/shared/lib/navigation/routeProgressStore";

/**
 * true enquanto houver navegação do router em andamento (navigation.state)
 * OU algum chunk lazy da rota ainda suspenso (routeProgressStore) — reflete
 * carregamento real, não uma simulação por tempo fixo.
 */
export const useRouteProgress = (): boolean => {
  const navigation = useNavigation();
  const isChunkLoading = useSyncExternalStore(
    routeProgressStore.subscribe,
    routeProgressStore.getSnapshot
  );

  return navigation.state !== "idle" || isChunkLoading;
};
