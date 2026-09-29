import { useEffect, type ReactNode } from "react";
import { routeProgressStore } from "@/shared/lib/navigation/routeProgressStore";

interface RouteLoadingFallbackProps {
  /** Skeleton/loader visual já existente no boundary — opcional. */
  children?: ReactNode;
}

/**
 * Fallback de <Suspense> que reporta o carregamento real de um chunk lazy
 * para a progress bar do topo — monta quando o chunk suspende, desmonta
 * quando resolve. Não substitui o skeleton visual do boundary, só observa
 * seu ciclo de vida.
 */
const RouteLoadingFallback = ({ children = null }: RouteLoadingFallbackProps) => {
  useEffect(() => {
    return routeProgressStore.begin();
  }, []);

  return <>{children}</>;
};

export default RouteLoadingFallback;
