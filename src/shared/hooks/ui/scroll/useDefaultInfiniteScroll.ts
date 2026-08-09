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
  threshold?: number;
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

  // Aciona o carregamento inicial se a lista não estiver cheia
  useEffect(() => {
    const container = listRef.current;
    if (!container || !onLoadMore || isLoadingMore) return;

    const { scrollHeight, clientHeight } = container;
    if (scrollHeight <= clientHeight) {
      onLoadMore();
    }
  }, [onLoadMore, isLoadingMore, listRef]);
};