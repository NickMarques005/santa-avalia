import { CountdownResult } from "@/shared/types/time/countdown.types";
import { computeCountdown, DEFAULT_COUNTDOWN_TICK_INTERVAL } from "@/shared/utils/countdown/computeCountdown";
import { useEffect, useMemo, useRef, useState } from "react";

export default function useCountdown(
  target?: Date | number | string | null,
  tickInterval = DEFAULT_COUNTDOWN_TICK_INTERVAL
): CountdownResult {
  const targetMs: number | null = useMemo(() => {
    if (!target) return null;
    if (typeof target === "number") return target;
    if (typeof target === "string") {
      const t = Date.parse(target);
      return Number.isNaN(t) ? null : t;
    }
    return (target as Date).getTime();
  }, [target]);

  const [state, setState] = useState<CountdownResult>(() =>
    computeCountdown(targetMs ?? null)
  );

  const timeoutRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    // inicializa imediatamente
    setState(computeCountdown(targetMs ?? null));

    // se não há target, só inicializar e retornar
    if (!targetMs) return () => {
      mountedRef.current = false;
    };

    const tick = () => {
      if (!mountedRef.current) return;
      setState(computeCountdown(targetMs));
    };

    const clearTimers = () => {
      if (timeoutRef.current != null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (intervalRef.current != null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const scheduleAlignedTicks = () => {
      // alinha ao próximo segundo (evita drift)
      const now = Date.now();
      const msToNextSecond = 1000 - (now % 1000);
      // usa timeout para alinhar, depois interval regular
      timeoutRef.current = window.setTimeout(() => {
        tick();
        intervalRef.current = window.setInterval(tick, Math.max(500, tickInterval));
        timeoutRef.current = null;
      }, msToNextSecond);
    };

    // visibilidade: quando aba oculta, limpamos timers; quando volta, recalculamos
    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearTimers();
      } else {
        // atualiza imediatamente e reagenda
        tick();
        scheduleAlignedTicks();
      }
    };

    scheduleAlignedTicks();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      mountedRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimers();
    };
  }, [targetMs, tickInterval]);

  return state;
}