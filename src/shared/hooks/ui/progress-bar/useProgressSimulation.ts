import { ProgressSimulationConfig } from "@/shared/types/components/progress-bar.types";
import { useCallback, useRef } from "react";

export const useProgressSimulation = () => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const currentProgressRef = useRef(0);

  const easingFunctions = {
    linear: (t: number) => t,
    'ease-in': (t: number) => t * t,
    'ease-out': (t: number) => t * (2 - t),
    'ease-in-out': (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  };

  const start = useCallback((config: ProgressSimulationConfig) => {
    const {
      duration,
      steps = 100,
      easing = 'ease-out',
      onUpdate,
      onComplete,
    } = config;

    // Limpa interval anterior se existir
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    currentProgressRef.current = 0;
    const intervalDuration = duration / steps;
    const easeFn = easingFunctions[easing];

    let step = 0;

    intervalRef.current = setInterval(() => {
      step++;
      const linearProgress = step / steps;
      const easedProgress = easeFn(linearProgress);
      const progress = Math.min(easedProgress * 100, 100);

      currentProgressRef.current = progress;
      onUpdate(progress);

      if (step >= steps) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        onComplete?.();
      }
    }, intervalDuration);
  }, []);

  const stop = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const complete = useCallback((onUpdate: (progress: number) => void) => {
    stop();
    currentProgressRef.current = 100;
    onUpdate(100);
  }, [stop]);

  return {
    start,
    stop,
    complete,
    currentProgress: currentProgressRef.current,
  };
};