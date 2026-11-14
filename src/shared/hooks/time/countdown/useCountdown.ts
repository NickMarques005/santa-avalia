import { CountdownResult } from "@/shared/types/time/countdown.types";
import { computeCountdown, DEFAULT_COUNTDOWN_TICK_INTERVAL } from "@/shared/utils/countdown/computeCountdown";
import { useEffect, useMemo, useRef, useState } from "react";

// folga depois da virada do segundo, pra o tick nunca cair um pouco antes dela
const TICK_MARGIN_MS = 20;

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
    };

    // Agenda o próximo tick na "virada" do segundo DA CONTAGEM (fração de ms do alvo), não na do relógio.
    // Alinhar ao relógio só funciona se o alvo cai em segundo cheio; com ms quebrados (ex.: prazo
    // prorrogado) o tick cai perto da virada e os segundos repetem/pulam. setTimeout reagendado a cada
    // tick (em vez de setInterval) também não acumula drift.
    const scheduleNext = () => {
      const remaining = targetMs - Date.now();
      if (remaining <= 0) return; // o último tick já gravou isFinished
      const delay =
        tickInterval > 1000 ? tickInterval : (remaining % 1000) + TICK_MARGIN_MS;
      timeoutRef.current = window.setTimeout(() => {
        timeoutRef.current = null;
        tick();
        scheduleNext();
      }, delay);
    };

    // visibilidade: quando aba oculta, limpamos timers; quando volta, recalculamos
    const handleVisibilityChange = () => {
      clearTimers();
      if (!document.hidden) {
        tick();
        scheduleNext();
      }
    };

    scheduleNext();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      mountedRef.current = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearTimers();
    };
  }, [targetMs, tickInterval]);

  return state;
}