import React, { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./BaseGrid.module.scss";
import SecondaryButton from "../../toggle/button/SecondaryButton";
import SkeletonCardGrid from "../../skeleton/grid/SkeletonCardGrid";
import type { BaseGridProps } from "./types";

const BaseGrid = <T extends object>({
  items,
  renderCard,
  reloadLoading = false,
  initialLoading = false,
  initialLoadingComponent,
  paginatedLoadingComponent,
  paginatedSkeletonCount,
  paginatedSkeletonItem,
  paginatedSkeletonRows = 2,
  emptyComponent,
  isEmpty,
  minCardWidth = 280,
  maxCardWidth,
  cardAspectRatio = null,
  gap = 16,
  className,
  wrapperClassName,
  cardClassName,
  cardStyle,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  manualLoadComponent,
  autoLoadLimit = Infinity,
  loadMoreDebounceMs = 800,
}: BaseGridProps<T>) => {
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

  // columns: usado para calcular skeletons quando paginatedSkeletonCount não informado
  const [columns, setColumns] = useState<number>(() => {
    if (typeof window === "undefined") return 1;
    const w = typeof document !== "undefined" && document.documentElement ? document.documentElement.clientWidth : window.innerWidth;
    const available = Math.max(0, w - gap);
    const itemWidthWithGap = Math.max(1, minCardWidth) + gap;
    return Math.max(1, Math.floor(available / itemWidthWithGap));
  });

  // ResizeObserver para atualizar columns
  useEffect(() => {
    const updateColumns = () => {
      const width = wrapperRef.current?.clientWidth ?? (typeof window !== "undefined" ? window.innerWidth : 0);
      const available = Math.max(0, width - gap);
      const itemWidthWithGap = Math.max(1, minCardWidth) + gap;
      const cols = Math.max(1, Math.floor(available / itemWidthWithGap));
      setColumns(cols);
    };

    updateColumns();
    if (!wrapperRef.current || typeof ResizeObserver === "undefined") {
      // fallback: listener de resize global
      const handler = () => updateColumns();
      window.addEventListener("resize", handler);
      return () => window.removeEventListener("resize", handler);
    }

    const ro = new ResizeObserver(() => updateColumns());
    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [minCardWidth, gap]);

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

  type RowItem = T | { __isLoader: true } | { __isSkeleton: true; __skeletonId: number } | { __isManualLoad: true };

  const itemsWithLoaders: RowItem[] = useMemo(() => {
    if (showLoaderItem) {
      const skeletonCount = typeof paginatedSkeletonCount === "number"
        ? paginatedSkeletonCount
        : Math.max(1, columns * Math.max(1, paginatedSkeletonRows));
      const skeletonItems: RowItem[] = Array.from({ length: skeletonCount }).map((_, i) => ({
        __isSkeleton: true,
        __skeletonId: i,
      }));
      const loaderItem: RowItem = { __isLoader: true };
      return [...items, ...(paginatedLoadingComponent ? [loaderItem] : skeletonItems)];
    }
    if (manualSentinelActive) return [...items, { __isManualLoad: true }];
    return items;
  }, [items, showLoaderItem, paginatedSkeletonCount, paginatedSkeletonRows, paginatedLoadingComponent, columns, manualSentinelActive]);

  const handleManualLoadClick = () => triggerLoadMore("manual");

  const renderItem = (item: RowItem, index: number) => {
    if ("__isLoader" in item) {
      return (
        <div key={`loader-${index}`} className={styles.loaderWrapper}>
          {paginatedLoadingComponent ?? <SkeletonCardGrid />}
        </div>
      );
    }
    if ("__isSkeleton" in item) {
      const skeletonContent = paginatedSkeletonItem
        ? typeof paginatedSkeletonItem === "function"
          ? paginatedSkeletonItem(item.__skeletonId)
          : paginatedSkeletonItem
        : <SkeletonCardGrid />;

      return (
        <div key={`skeleton-${item.__skeletonId}`} className={clsx(styles.cardWrapper, cardClassName)} style={{}}>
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
        <div key={`manual-load-${index}`} className={styles.manualLoadWrapper}>
          {inner}
        </div>
      );
    }

    // render normal item
    const actualItem = item as T;
    // compute wrapper style:
    let wrapperStyle: React.CSSProperties | undefined = undefined;
    if (typeof cardStyle === "function") {
      wrapperStyle = cardStyle(actualItem, index);
    } else if (typeof cardStyle === "object" && cardStyle) {
      wrapperStyle = { ...cardStyle };
    }

    // If a global aspect ratio is provided and the wrapperStyle doesn't set it, apply it.
    if (cardAspectRatio && (!wrapperStyle || wrapperStyle.aspectRatio == null)) {
      wrapperStyle = { ...(wrapperStyle ?? {}), aspectRatio: cardAspectRatio };
    }

    return (
      <div key={index} className={clsx(styles.cardWrapper, cardClassName)} style={wrapperStyle}>
        {renderCard(actualItem, index)}
      </div>
    );
  };

  if (initialLoading || localInitialVisible) {
    return (
      <div ref={wrapperRef} className={clsx(styles.gridContainer, wrapperClassName)}>
        {initialLoadingComponent ?? <SkeletonCardGrid />}
      </div>
    );
  }

  const isGridEmpty = isEmpty ?? (!initialLoading && items.length === 0);

  const maxWidthConstraint = maxCardWidth ? `min(100%, ${maxCardWidth}px)` : '1fr';

  return (
    <div ref={wrapperRef} className={clsx(styles.gridContainer, wrapperClassName)}>
      {isGridEmpty ? (
        <div className={styles.emptyWrapper}>
          {emptyComponent ?? (
            <div className={styles.defaultEmpty}>
              <div className={styles.emptyIcon} />
              <p>Nenhum item encontrado.</p>
            </div>
          )}
        </div>
      ) : (
        <div
          className={clsx(styles.grid, className)}
          style={{
            gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${minCardWidth}px), ${maxWidthConstraint}))`,
            gap,
          }}
        >
          {itemsWithLoaders.map(renderItem)}
        </div>
      )}
    </div>
  );
};

export default BaseGrid;