import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./BaseList.module.scss";
import SecondaryButton from "../../toggle/button/SecondaryButton";
import SkeletonCardList from "../../skeleton/list/SkeletonCardList";
import { BaseListProps } from "./types";

const BaseList = <T extends object>({
  items,
  renderItem,
  reloadLoading = false,
  initialLoading = false,
  initialLoadingComponent,
  paginatedLoadingComponent,
  paginatedSkeletonCount,
  paginatedSkeletonItem,
  emptyComponent,
  isEmpty,
  cardAspectRatio,
  cardMaxWidth,
  gap = 24,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  manualLoadComponent,
  autoLoadLimit = Infinity,
  loadMoreDebounceMs = 800,
  containerClassName,
  listClassName,
  cardClassName,
  cardStyle,
  emptyWrapperClassName,
  defaultEmptyClassName,
}: BaseListProps<T>) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  const [localInitialVisible, setLocalInitialVisible] = useState(false);
  const [localPaginatedVisible, setLocalPaginatedVisible] = useState(false);
  const initialTimerRef = useRef<number | null>(null);
  const paginatedTimerRef = useRef<number | null>(null);
  const initialStartRef = useRef<number | null>(null);
  const paginatedStartRef = useRef<number | null>(null);

  // Reset autoLoad quando troca dataset
  useEffect(() => {
    if (items.length < prevItemsLengthRef.current) autoLoadCountRef.current = 0;
    prevItemsLengthRef.current = items.length;
  }, [items.length]);

  // Trigger load
  const triggerLoadMore = (reason?: "manual" | "auto") => {
    if (!loadMore || !hasMore || isLoadingMore) return false;
    const now = Date.now();
    if (now - lastCallRef.current < loadMoreDebounceMs) return false;
    lastCallRef.current = now;
    if (reason === "auto") autoLoadCountRef.current += 1;
    loadMore();
    return true;
  };

  // Initial loading mínimo
  useEffect(() => {
    if (initialLoading) {
      initialStartRef.current = Date.now();
      setLocalInitialVisible(true);
    } else if (initialStartRef.current) {
      const elapsed = Date.now() - initialStartRef.current;
      const remain = Math.max(0, loadMoreDebounceMs - elapsed);
      if (remain <= 0) setLocalInitialVisible(false);
      else initialTimerRef.current = window.setTimeout(() => setLocalInitialVisible(false), remain);
    }

    return () => {
      if (initialTimerRef.current) clearTimeout(initialTimerRef.current);
    };
  }, [initialLoading, loadMoreDebounceMs]);

  // Paginated / reload loading mínimo
  useEffect(() => {
    if (isLoadingMore || reloadLoading) {
      paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
    } else if (paginatedStartRef.current) {
      const elapsed = Date.now() - paginatedStartRef.current;
      const remain = Math.max(0, loadMoreDebounceMs - elapsed);
      if (remain <= 0) setLocalPaginatedVisible(false);
      else paginatedTimerRef.current = window.setTimeout(() => setLocalPaginatedVisible(false), remain);
    }

    return () => {
      if (paginatedTimerRef.current) clearTimeout(paginatedTimerRef.current);
    };
  }, [isLoadingMore, reloadLoading, loadMoreDebounceMs]);

  const showLoaderItem = isLoadingMore || reloadLoading || localPaginatedVisible;
  const manualSentinelActive = hasMore && !showLoaderItem && autoLoadCountRef.current >= autoLoadLimit;

  type ListItem = T | { __isLoader: true } | { __isSkeleton: true; __skeletonId: number } | { __isManualLoad: true };

  const itemsWithLoaders: ListItem[] = useMemo(() => {
    if (showLoaderItem) {
      const skeletonCount = paginatedSkeletonCount ?? 3;
      const skeletonItems: ListItem[] = Array.from({ length: skeletonCount }).map((_, i) => ({
        __isSkeleton: true,
        __skeletonId: i,
      }));
      const loaderItem: ListItem = { __isLoader: true };
      return [...items, ...(paginatedLoadingComponent ? [loaderItem] : skeletonItems)];
    }
    if (manualSentinelActive) return [...items, { __isManualLoad: true }];
    return items;
  }, [items, showLoaderItem, paginatedSkeletonCount, paginatedLoadingComponent, manualSentinelActive]);

  const handleManualLoadClick = () => triggerLoadMore("manual");

  const renderListItem = (item: ListItem, index: number) => {
    if ("__isLoader" in item) {
      return (
        <div key="loader" className={styles.loaderWrapper}>
          {paginatedLoadingComponent ?? <SkeletonCardList />}
        </div>
      );
    }
    if ("__isSkeleton" in item) {
      const skeletonContent = paginatedSkeletonItem
        ? typeof paginatedSkeletonItem === "function"
          ? paginatedSkeletonItem(item.__skeletonId)
          : paginatedSkeletonItem
        : <SkeletonCardList />;
      
      return (
        <div key={`skeleton-${item.__skeletonId}`} className={clsx(styles.cardWrapper, cardClassName)} style={cardStyle}>
          {skeletonContent}
        </div>
      );
    }
    if ("__isManualLoad" in item) {
      const inner =
        typeof manualLoadComponent === "function"
          ? manualLoadComponent(handleManualLoadClick, !!isLoadingMore)
          : manualLoadComponent ?? (
              <SecondaryButton
                text="Carregar mais"
                variant="filledBlack"
                onClick={handleManualLoadClick}
                width="220px"
              />
            );
      return (
        <div key="manual-load" className={styles.manualLoadWrapper}>
          {inner}
        </div>
      );
    }
    
    return (
      <div key={index} className={clsx(styles.cardWrapper, cardClassName)} style={cardStyle}>
        {renderItem(item as T, index)}
      </div>
    );
  };

  if (initialLoading || localInitialVisible) {
    return (
      <div ref={wrapperRef} className={clsx(styles.listContainer, containerClassName)}>
        {initialLoadingComponent ?? <SkeletonCardList />}
      </div>
    );
  }

  const isListEmpty = isEmpty ?? (!initialLoading && items.length === 0);

  return (
    <div 
      ref={wrapperRef} 
      className={clsx(styles.listContainer, containerClassName)}
      style={{
        ['--card-aspect-ratio' as string]: cardAspectRatio,
        ['--card-max-width' as string]: cardMaxWidth ? `${cardMaxWidth}px` : 'none',
        ['--list-gap' as string]: `${gap}px`,
      }}
    >
      {isListEmpty ? (
        <div className={clsx(styles.emptyWrapper, emptyWrapperClassName)}>
          {emptyComponent ?? (
            <div className={clsx(styles.defaultEmpty, defaultEmptyClassName)}>
              <div className={styles.emptyIcon} />
              <p>Nenhum item encontrado.</p>
            </div>
          )}
        </div>
      ) : (
        <div className={clsx(styles.list, listClassName)}>
          {itemsWithLoaders.map(renderListItem)}
        </div>
      )}
    </div>
  );
};

export default BaseList;