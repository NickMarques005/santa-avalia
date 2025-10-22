import { useEffect, useMemo, useState } from "react";

export type CountdownResult = {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
};

const ms = {
  second: 1000,
  minute: 60 * 1000,
  hour: 60 * 60 * 1000,
  day: 24 * 60 * 60 * 1000,
};

export function computeCountdown(targetTime: number | null | undefined): CountdownResult {
  const now = Date.now();
  const totalMs = targetTime ? Math.max(0, targetTime - now) : 0;
  const days = Math.floor(totalMs / ms.day);
  const hours = Math.floor((totalMs % ms.day) / ms.hour);
  const minutes = Math.floor((totalMs % ms.hour) / ms.minute);
  const seconds = Math.floor((totalMs % ms.minute) / ms.second);
  return {
    totalMs,
    days,
    hours,
    minutes,
    seconds,
    isFinished: totalMs <= 0,
  };
}

export default function useCountdown(
  target?: Date | number | string | null,
  tickInterval = 1000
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

  const [state, setState] = useState<CountdownResult>(() => computeCountdown(targetMs ?? null));

  useEffect(() => {
    // initialize
    setState(computeCountdown(targetMs ?? null));
    if (!targetMs) return;

    let mounted = true;
    const tick = () => {
      if (!mounted) return;
      setState(computeCountdown(targetMs));
    };

    // Tick aligned to interval
    const id = window.setInterval(tick, Math.max(500, tickInterval));
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [targetMs, tickInterval]);

  return state;
}