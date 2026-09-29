import { useEffect, useRef } from "react";

// Sentinel simples baseado em IntersectionObserver — mesma lógica já usada
// internamente em GroupedList/GroupedGrid, extraída aqui pra reuso em
// listas paginadas sem virtualização (ex: painel de importar formulários).
export function useLoadMoreSentinel(
  hasMore: boolean,
  onLoadMore?: () => void,
  rootMargin = "200px",
) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore || !onLoadMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onLoadMore();
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore, rootMargin]);

  return sentinelRef;
}

export default useLoadMoreSentinel;
