import { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";

interface UseProgressBarToastOptions {
  toastId: string;
  duration?: number;
}

const TICK_MS = 100;

export function useProgressBarToast({
  toastId,
  duration = 5000,
}: UseProgressBarToastOptions) {
  const [progress, setProgress] = useState(0);
  const isPaused = useRef(false);
  const elapsed = useRef(0);

  useEffect(() => {
    // duration=Infinity (toasts persistentes, sem auto-dismiss) — sem barra
    // de progresso pra rodar, então nem inicia o interval.
    if (!Number.isFinite(duration)) return;

    const interval = setInterval(() => {
      if (isPaused.current) return;

      elapsed.current += TICK_MS;
      const pct = Math.min((elapsed.current / duration) * 100, 100);
      setProgress(pct);

      if (elapsed.current >= duration) {
        clearInterval(interval);
        toast.dismiss(toastId);
      }
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [toastId, duration]);

  const pause = () => {
    isPaused.current = true;
  };
  const resume = () => {
    isPaused.current = false;
  };

  return { progress, pause, resume };
}
