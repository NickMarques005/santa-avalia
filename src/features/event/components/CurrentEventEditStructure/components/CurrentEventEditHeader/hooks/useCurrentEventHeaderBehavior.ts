import { useEffect, useRef, useCallback } from "react";

type UseCurrentEventHeaderBehaviorArgs = {
  isLoading: boolean;
  notFound: boolean;
  setExpanded: (v: boolean) => void;
  collapseDelayMs?: number;
};

type UseCurrentEventHeaderBehaviorReturn = {
  handleFocus: () => void;
  handleBlur: () => void;
};

export default function useCurrentEventHeaderBehavior({
  isLoading,
  notFound,
  setExpanded,
  collapseDelayMs = 0,
}: UseCurrentEventHeaderBehaviorArgs): UseCurrentEventHeaderBehaviorReturn {
  // indica se a expansão atual foi forçada pelo loading
  const loadingForcedRef = useRef(false);
  // indica se o usuário interagiu (via foco / tecla / clique)
  const userInteractedRef = useRef(false);
  // timeout para atraso no recolhimento
  const timeoutRef = useRef<number | null>(null);

  // limpa timeout ao desmontar
  useEffect(() => {
    return () => {
      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    // Se iniciar loading: força expandir imediatamente
    if (isLoading) {
      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      loadingForcedRef.current = true;
      setExpanded(true);
      return;
    }

    // Se "notFound": limpamos flags e fechamos
    if (notFound) {
      loadingForcedRef.current = false;
      userInteractedRef.current = false;
      if (timeoutRef.current != null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setExpanded(false);
      return;
    }

    // Quando o loading terminou:
    if (!isLoading) {
      // Se o loading forçou a expansão e o usuário NÃO interagiu, recolhemos.
      if (loadingForcedRef.current && !userInteractedRef.current) {
        if (collapseDelayMs > 0) {
          if (timeoutRef.current != null) {
            window.clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
          }
          timeoutRef.current = window.setTimeout(() => {
            loadingForcedRef.current = false;
            timeoutRef.current = null;
            setExpanded(false);
          }, collapseDelayMs);
        } else {
          loadingForcedRef.current = false;
          setExpanded(false);
        }
      } else {
        // limpamos a flag de loading, mas respeitamos expanded atual (usuário pode ter aberto)
        loadingForcedRef.current = false;
      }
    }
  }, [isLoading, notFound, setExpanded, collapseDelayMs]);

  // Focus (keyboard / accessibility) abre o header e marca interação de usuário
  const handleFocus = useCallback(() => {
    if (notFound) return;
    userInteractedRef.current = true;
    setExpanded(true);
  }, [notFound, setExpanded]);

  // Blur fecha o header (se não for loading)
  const handleBlur = useCallback(() => {
    if (notFound || isLoading) return;
    userInteractedRef.current = false;
    setExpanded(false);
  }, [notFound, isLoading, setExpanded]);

  return {
    handleFocus,
    handleBlur,
  };
}