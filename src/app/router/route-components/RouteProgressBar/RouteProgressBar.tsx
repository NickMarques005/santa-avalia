import { useEffect, useRef, useState } from "react";
import { useRouteProgress } from "@/shared/hooks/navigation/useRouteProgress";
import styles from "./RouteProgressBar.module.scss";

type Phase = "idle" | "loading" | "done";

// Delay antes de exibir a barra — evita "flash" em navegações quase
// instantâneas (rota já em cache). Carregamentos reais que passam disso
// mostram a barra normalmente.
const SHOW_DELAY_MS = 120;
const DONE_DISPLAY_MS = 250;

/**
 * Barra de progresso do topo (estilo YouTube) vinculada ao estado real de
 * navegação — useNavigation() do router + carregamento de chunks lazy via
 * routeProgressStore (ver RouteLoadingFallback). Não é uma simulação por
 * tempo fixo.
 */
const RouteProgressBar = () => {
  const isLoading = useRouteProgress();
  const [phase, setPhase] = useState<Phase>("idle");
  const showTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (isLoading) {
      showTimer.current = setTimeout(() => setPhase("loading"), SHOW_DELAY_MS);
      return () => clearTimeout(showTimer.current);
    }

    clearTimeout(showTimer.current);
    setPhase((prev) => (prev === "loading" ? "done" : "idle"));
  }, [isLoading]);

  useEffect(() => {
    if (phase !== "done") return;
    hideTimer.current = setTimeout(() => setPhase("idle"), DONE_DISPLAY_MS);
    return () => clearTimeout(hideTimer.current);
  }, [phase]);

  if (phase === "idle") return null;

  return (
    <div
      className={`${styles.bar} ${phase === "loading" ? styles.barActive : styles.barDone}`}
      aria-hidden="true"
    />
  );
};

export default RouteProgressBar;
