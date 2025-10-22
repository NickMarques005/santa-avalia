import { useEffect, useRef, useCallback, useState } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";

interface UseMobileCurrentEventHeaderBehaviorArgs {
  isLoading: boolean;
  notFound: boolean;
  collapseDelayMs?: number;
  externalProgress?: MotionValue<number>;
}

interface UseMobileCurrentEventHeaderBehaviorReturn {
  expanded: boolean;
  handleToggle: () => void;
  progress: MotionValue<number>; // MotionValue base (sem spring) — atualizado imediatamente
}

export const useMobileCurrentEventHeaderBehavior = ({
  isLoading,
  notFound,
  collapseDelayMs = 200,
  externalProgress,
}: UseMobileCurrentEventHeaderBehaviorArgs): UseMobileCurrentEventHeaderBehaviorReturn => {
  const [expanded, setExpanded] = useState<boolean>(false);

  const loadingForcedRef = useRef<boolean>(false);
  const userInteractedRef = useRef<boolean>(false);
  const timeoutRef = useRef<number | null>(null);

  // base progress: se receber external, usa ele; senão cria local
  const internalProgressValue = useMotionValue<number>(0);
  const baseProgress = externalProgress ?? internalProgressValue;

  // sincroniza baseProgress com state expanded (set imediato)
  useEffect(() => {
    baseProgress.set(expanded ? 1 : 0);
  }, [expanded, baseProgress]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isLoading) {
      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      loadingForcedRef.current = true;
      userInteractedRef.current = false;
      setExpanded(true);
      baseProgress.set(1);
      return;
    }

    if (notFound) {
      loadingForcedRef.current = false;
      userInteractedRef.current = false;
      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setExpanded(false);
      baseProgress.set(0);
      return;
    }

    if (!isLoading && loadingForcedRef.current && !userInteractedRef.current) {
      if (collapseDelayMs > 0) {
        if (timeoutRef.current != null) {
          window.clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = window.setTimeout(() => {
          loadingForcedRef.current = false;
          timeoutRef.current = null;
          setExpanded(false);
          baseProgress.set(0);
        }, collapseDelayMs);
      } else {
        loadingForcedRef.current = false;
        setExpanded(false);
        baseProgress.set(0);
      }
    } else {
      loadingForcedRef.current = false;
    }
  }, [isLoading, notFound, collapseDelayMs, baseProgress]);

  const handleToggle = useCallback(() => {
    if (notFound || isLoading) return;
    userInteractedRef.current = true;
    setExpanded((prev) => {
      const next = !prev;
      baseProgress.set(next ? 1 : 0);
      return next;
    });
  }, [notFound, isLoading, baseProgress]);

  return {
    expanded,
    handleToggle,
    progress: baseProgress,
  };
};

export default useMobileCurrentEventHeaderBehavior;
