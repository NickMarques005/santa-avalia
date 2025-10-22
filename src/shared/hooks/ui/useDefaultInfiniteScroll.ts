import { useEffect } from "react";

export const useDefaultInfiniteScroll = ({
  listRef,
  onLoadMore,
  isLoadingMore,
  threshold = 100,
}: {
  listRef: React.RefObject<HTMLElement | null>;
  onLoadMore?: () => Promise<void>;
  isLoadingMore: boolean;
  threshold?: number; // distância em px do final para acionar
}) => {
  useEffect(() => {
    const container = listRef.current;
    if (!container || !onLoadMore) return;

    const handleScroll = async () => {
      const { scrollTop, scrollHeight, clientHeight } = container;

      const isNearBottom = scrollHeight - scrollTop - clientHeight < threshold;

      if (isNearBottom && !isLoadingMore) {
        await onLoadMore();
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, [onLoadMore, isLoadingMore, listRef, threshold]);
};
