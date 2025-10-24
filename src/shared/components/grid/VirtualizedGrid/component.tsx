import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import clsx from "clsx";
import type { VirtualizedGridProps, ManualLoadRenderer } from "./types";
import SecondaryButton from "../../toggle/button/SecondaryButton";
import styles from "./VirtualizedGrid.module.scss";

export default function VirtualizedGrid<T extends object>({
  items,
  renderCard,
  height,
  rowHeight = 250,
  minCardWidth = 220,
  gap = 16,
  overscan = 2,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  reloadLoading = false,
  initialLoading = false,
  initialLoadingComponent,
  paginatedLoadingComponent,
  paginatedLoadingMode = "loader",
  paginatedSkeletonCount,
  paginatedSkeletonRows = 1,
  paginatedSkeletonItem,
  autoLoadLimit = Infinity,
  manualLoadComponent = ((onClick: () => void) => (
    <SecondaryButton text="Carregar mais" variant="filled-black" onClick={onClick} width="220px" />
  )) as ManualLoadRenderer,
  className,
  containerStyle,
  loadMoreThrottleMs = 300,
  isEmpty,
  emptyComponent,
  footerBufferHeight = 0,
  paginatedSentinelHeight = 0,
  maxColumns = 4,
}: VirtualizedGridProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  const initialTimerRef = useRef<number | null>(null);
  const paginatedTimerRef = useRef<number | null>(null);
  const initialStartRef = useRef<number | null>(null);
  const paginatedStartRef = useRef<number | null>(null);
  const [localInitialVisible, setLocalInitialVisible] = useState(false);
  const [localPaginatedVisible, setLocalPaginatedVisible] = useState(false);

  const [columns, setColumns] = useState<number>(1);
  const [containerWidth, setContainerWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  const updateColumns = useCallback(() => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    setContainerWidth(width);

    const availableWidth = Math.max(0, width - gap);
    const itemWidthWithGap = Math.max(1, minCardWidth) + gap;
    const calculatedCols = Math.max(1, Math.floor(availableWidth / itemWidthWithGap));
    const cols = Math.max(1, Math.min(maxColumns, calculatedCols));
    setColumns(cols);
  }, [minCardWidth, gap, maxColumns]);

  useEffect(() => {
    updateColumns();
    if (!containerRef.current) return;
    const ro = new ResizeObserver(() => updateColumns());
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [updateColumns, maxColumns]);

  const rows = useMemo(() => {
    const out: T[][] = [];
    for (let i = 0; i < items.length; i += columns) out.push(items.slice(i, i + columns));
    return out;
  }, [items, columns]);

  const naturalHeight = useMemo(() => {
    const contentHeight = rows.length * (rowHeight + gap);
    const footerHeight = hasMore ? (paginatedSentinelHeight || rowHeight) + (footerBufferHeight ?? 0) : 0;
    return contentHeight + footerHeight;
  }, [rows.length, rowHeight, gap, hasMore, paginatedSentinelHeight, footerBufferHeight]);

  const totalRows = rows.length + (hasMore ? 1 : 0);
  const containerHeight = useMemo(() => (typeof height === "number" ? height : naturalHeight), [height, naturalHeight]);

  useEffect(() => {
    if (initialLoading) {
      initialStartRef.current = Date.now();
      setLocalInitialVisible(true);
      if (initialTimerRef.current) {
        window.clearTimeout(initialTimerRef.current);
        initialTimerRef.current = null;
      }
      return;
    }
    if (initialStartRef.current) {
      const elapsed = Date.now() - initialStartRef.current;
      const remain = Math.max(0, loadMoreThrottleMs - elapsed);
      if (remain <= 0) {
        setLocalInitialVisible(false);
        initialStartRef.current = null;
      } else {
        if (initialTimerRef.current) window.clearTimeout(initialTimerRef.current);
        initialTimerRef.current = window.setTimeout(() => {
          setLocalInitialVisible(false);
          initialTimerRef.current = null;
          initialStartRef.current = null;
        }, remain);
      }
    }
    return () => {
      if (initialTimerRef.current) {
        window.clearTimeout(initialTimerRef.current);
        initialTimerRef.current = null;
      }
    };
  }, [initialLoading, loadMoreThrottleMs]);

  useEffect(() => {
    const shouldShow = isLoadingMore || reloadLoading;
    if (shouldShow) {
      if (!paginatedStartRef.current) paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
      if (paginatedTimerRef.current) {
        window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = null;
      }
      return;
    }
    if (paginatedStartRef.current) {
      const elapsed = Date.now() - paginatedStartRef.current;
      const remain = Math.max(0, loadMoreThrottleMs - elapsed);
      if (remain <= 0) {
        setLocalPaginatedVisible(false);
        paginatedStartRef.current = null;
      } else {
        if (paginatedTimerRef.current) window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = window.setTimeout(() => {
          setLocalPaginatedVisible(false);
          paginatedTimerRef.current = null;
          paginatedStartRef.current = null;
        }, remain);
      }
    }
    return () => {
      if (paginatedTimerRef.current) {
        window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = null;
      }
    };
  }, [isLoadingMore, reloadLoading, loadMoreThrottleMs]);

  const triggerLoadMore = useCallback(
    (reason?: "auto" | "manual") => {
      if (!hasMore || isLoadingMore || !loadMore) return false;
      const now = Date.now();
      if (now - lastCallRef.current < loadMoreThrottleMs) return false;
      lastCallRef.current = now;
      if (reason === "auto") autoLoadCountRef.current += 1;

      paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
      if (paginatedTimerRef.current) {
        window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = null;
      }

      loadMore();
      return true;
    },
    [hasMore, isLoadingMore, loadMore, loadMoreThrottleMs]
  );

  useEffect(() => {
    if (items.length < prevItemsLengthRef.current) autoLoadCountRef.current = 0;
    prevItemsLengthRef.current = items.length;
  }, [items.length]);

  const virtualizer = useVirtualizer({
    count: totalRows,
    getScrollElement: () => (typeof height === "number" ? containerRef.current : null),
    estimateSize: () => rowHeight + gap,
    overscan,
  });

  const shouldVirtualize = typeof height === "number";

  const attachSentinel = useCallback(
    (el: HTMLDivElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
      sentinelRef.current = el;
      if (!el || !hasMore) return;

      const root = shouldVirtualize ? containerRef.current : null;
      const rootMargin = "300px";

      observerRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (hasMore && autoLoadCountRef.current < autoLoadLimit) {
                triggerLoadMore("auto");
              }
            }
          }
        },
        { root, rootMargin, threshold: 0.01 }
      );

      observerRef.current.observe(el);
    },
    [hasMore, shouldVirtualize, triggerLoadMore, autoLoadLimit]
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!shouldVirtualize || !hasMore || autoLoadCountRef.current >= autoLoadLimit || isLoadingMore) return;
    const virtualItems = virtualizer.getVirtualItems();
    if (!virtualItems || virtualItems.length === 0) return;
    const lastVirtual = virtualItems[virtualItems.length - 1];
    if (!lastVirtual) return;

    const triggerThreshold = Math.max(0, rows.length - 3);
    if (lastVirtual.index >= triggerThreshold) {
      triggerLoadMore("auto");
    }
  }, [virtualizer.getVirtualItems(), rows.length, shouldVirtualize, hasMore, isLoadingMore, autoLoadLimit, triggerLoadMore]);

  useEffect(() => {
    if (!shouldVirtualize || !hasMore || !containerRef.current || autoLoadCountRef.current >= autoLoadLimit) return;
    const container = containerRef.current;
    const handleScroll = () => {
      if (isLoadingMore) return;
      const { scrollTop, scrollHeight, clientHeight } = container;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;
      if (scrollPercentage >= 0.85) {
        triggerLoadMore("auto");
      }
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [shouldVirtualize, hasMore, isLoadingMore, autoLoadLimit, triggerLoadMore]);

  const renderRow = useCallback(
    (rowIndex: number, style: React.CSSProperties) => {
      if (rowIndex === rows.length) {
        const showLoader = localPaginatedVisible;
        const manualSentinelActive = hasMore && !showLoader && autoLoadCountRef.current >= autoLoadLimit;
        const footerHeight = paginatedSentinelHeight || rowHeight;
        const totalFooterHeight = footerHeight + (footerBufferHeight ?? 0);

        if (showLoader) {
          if (paginatedLoadingMode === "loader") {
            return (
              <div style={{ ...style, height: totalFooterHeight, display: "flex", alignItems: "center", justifyContent: "center", padding: 8 }} key="footer-loader">
                {paginatedLoadingComponent ?? <div>Carregando…</div>}
              </div>
            );
          }

          const skeletonCount = typeof paginatedSkeletonCount === "number" ? paginatedSkeletonCount : columns * Math.max(1, paginatedSkeletonRows);
          const itemWidth = (containerWidth - gap * (columns - 1)) / columns;

          return (
            <div style={{ ...style, height: totalFooterHeight, display: "flex", alignItems: "center", justifyContent: "center", padding: gap / 2 }} key="footer-skeleton">
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(skeletonCount, columns)}, 1fr)`, gap, width: "100%", maxWidth: containerWidth }}>
                {Array.from({ length: skeletonCount }).map((_, i) => (
                  <div key={i} style={{ width: itemWidth }}>
                    {typeof paginatedSkeletonItem === "function" ? paginatedSkeletonItem(i) : paginatedSkeletonItem ?? <div style={{ height: rowHeight, background: "#f0f0f0", borderRadius: 4 }} />}
                  </div>
                ))}
              </div>
              <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
            </div>
          );
        }

        if (manualSentinelActive) {
          return (
            <div style={{ ...style, height: totalFooterHeight, display: "flex", alignItems: "center", justifyContent: "center", padding: 8 }} key="footer-manual">
              {typeof manualLoadComponent === "function" ? manualLoadComponent(() => triggerLoadMore("manual"), !!localPaginatedVisible) : manualLoadComponent}
              <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
            </div>
          );
        }

        return (
          <div style={{ ...style, height: totalFooterHeight }} key="footer-empty">
            <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
          </div>
        );
      }

      const rowData = rows[rowIndex];
      if (!rowData) return null;
      const itemWidth = (containerWidth - gap * (columns - 1)) / columns;

      return (
        <div style={{ ...style, display: "flex", gap, padding: `${gap / 2}px 0` }} key={`row-${rowIndex}`}>
          {rowData.map((item, colIndex) => (
            <div key={rowIndex * columns + colIndex} style={{ width: itemWidth, height: rowHeight, flexShrink: 0 }}>
              {renderCard(item, rowIndex * columns + colIndex)}
            </div>
          ))}
        </div>
      );
    },
    [
      rows,
      columns,
      containerWidth,
      gap,
      rowHeight,
      renderCard,
      hasMore,
      localPaginatedVisible,
      paginatedLoadingMode,
      paginatedLoadingComponent,
      paginatedSkeletonCount,
      paginatedSkeletonRows,
      paginatedSkeletonItem,
      manualLoadComponent,
      triggerLoadMore,
      paginatedSentinelHeight,
      footerBufferHeight,
      autoLoadLimit,
      attachSentinel,
    ]
  );

  const explicitEmpty = typeof isEmpty === "boolean" ? isEmpty : items.length === 0;
  const shouldShowInitial = initialLoading || localInitialVisible;

  if (shouldShowInitial) {
    return (
      <div ref={containerRef} className={className} style={{ height: containerHeight, ...(typeof height === "number" ? { overflow: "auto" } : {}), ...(containerStyle ?? {}) }}>
        {initialLoadingComponent ?? <div>Carregando...</div>}
      </div>
    );
  }

  if (explicitEmpty) {
    return (
      <div ref={containerRef} className={clsx(styles.emptyWrapper, className)} style={containerStyle}>
        {emptyComponent ?? (
          <div className={styles.defaultEmpty}>
            <div className={styles.emptyIcon} />
            <p>Nenhum item encontrado.</p>
          </div>
        )}
      </div>
    );
  }

  if (!shouldVirtualize) {
    return (
      <div ref={containerRef} className={className} style={{ height: containerHeight, ...(containerStyle ?? {}) }}>
        {rows.map((_, rowIndex) => (
          <React.Fragment key={`frag-${rowIndex}`}>{renderRow(rowIndex, { height: rowHeight + gap })}</React.Fragment>
        ))}

        {hasMore &&
          (() => {
            const showLoader = localPaginatedVisible;
            const manualSentinelActive = hasMore && !showLoader && autoLoadCountRef.current >= autoLoadLimit;
            const footerHeight = paginatedSentinelHeight || rowHeight;
            const totalFooterHeight = footerHeight + (footerBufferHeight ?? 0);

            if (showLoader) {
              if (paginatedLoadingMode === "loader") {
                return (
                  <div style={{ height: totalFooterHeight, display: "flex", alignItems: "center", justifyContent: "center", padding: 8 }} key="footer-loader-static">
                    {paginatedLoadingComponent ?? <div>Carregando…</div>}
                  </div>
                );
              }

              const skeletonCount = typeof paginatedSkeletonCount === "number" ? paginatedSkeletonCount : columns * Math.max(1, paginatedSkeletonRows);
              const itemWidth = (containerWidth - gap * (columns - 1)) / columns;

              return (
                <div style={{ height: totalFooterHeight, display: "flex", alignItems: "center", justifyContent: "center", padding: gap / 2 }} key="footer-skeleton-static">
                  <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(skeletonCount, columns)}, 1fr)`, gap, width: "100%", maxWidth: containerWidth }}>
                    {Array.from({ length: skeletonCount }).map((_, i) => (
                      <div key={i} style={{ width: itemWidth }}>
                        {typeof paginatedSkeletonItem === "function" ? paginatedSkeletonItem(i) : paginatedSkeletonItem ?? <div style={{ height: rowHeight, background: "#f0f0f0", borderRadius: 4 }} />}
                      </div>
                    ))}
                  </div>
                  <div ref={attachSentinel} style={{ width: "100%", height: 1, position: "absolute", pointerEvents: "none" }} />
                </div>
              );
            }

            if (manualSentinelActive) {
              return (
                <div style={{ height: totalFooterHeight, display: "flex", alignItems: "center", justifyContent: "center", padding: 8 }} key="footer-manual-static">
                  {typeof manualLoadComponent === "function" ? manualLoadComponent(() => triggerLoadMore("manual"), !!localPaginatedVisible) : manualLoadComponent}
                  <div ref={attachSentinel} style={{ width: "100%", height: 1, position: "absolute", pointerEvents: "none" }} />
                </div>
              );
            }

            return <div style={{ height: totalFooterHeight }} key="footer-empty-static"><div ref={attachSentinel} style={{ width: "100%", height: 1 }} /></div>;
          })()}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className} style={{ height: containerHeight, overflow: "auto", ...(containerStyle ?? {}) }}>
      <div style={{ height: `${virtualizer.getTotalSize()}px`, width: "100%", position: "relative" }}>
        {virtualizer.getVirtualItems().map((virtualRow) => (
          <div key={virtualRow.key} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${virtualRow.size}px`, transform: `translateY(${virtualRow.start}px)` }}>
            {renderRow(virtualRow.index, { height: virtualRow.size })}
          </div>
        ))}

        <div
          ref={attachSentinel}
          style={{
            position: "absolute",
            top: Math.max(0, virtualizer.getTotalSize() - 1),
            left: 0,
            width: "100%",
            height: 2,
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
