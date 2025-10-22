import { useEffect, useRef } from "react";

export const useReverseInfiniteScroll = ({
  listRef,
  onLoadMore,
  isLoadingMore,
  threshold = 50, // valor padrão
}: {
  listRef: React.RefObject<HTMLElement | null>;
  onLoadMore?: () => Promise<void>;
  isLoadingMore: boolean;
  threshold?: number;
}) => {
  const prevScrollHeightRef = useRef<number | null>(null);

  useEffect(() => {
    const container = listRef.current;
    if (!container || !onLoadMore) return;

    const handleScroll = async () => {
      if (container.scrollTop < threshold && !isLoadingMore) {
        prevScrollHeightRef.current = container.scrollHeight;

        await onLoadMore();

        requestAnimationFrame(() => {
          if (prevScrollHeightRef.current !== null) {
            const newScrollTop =
              container.scrollHeight - prevScrollHeightRef.current;
            container.scrollTop = newScrollTop;
            prevScrollHeightRef.current = null;
          }
        });
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, [onLoadMore, isLoadingMore, listRef, threshold]);
};