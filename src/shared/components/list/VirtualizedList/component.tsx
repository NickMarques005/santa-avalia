import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import clsx from "clsx";
import type { VirtualizedListProps, ManualLoadRenderer } from "./types";
import SecondaryButton from "../../toggle/button/SecondaryButton";
import styles from "./VirtualizedList.module.scss";
import SkeletonCardList from "../../skeleton/list/SkeletonCardList";

export default function VirtualizedList<T>({
  items,
  height,
  itemHeight,
  gap = 12,
  overscan = 5,
  renderItem,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
  initialLoading = false,
  reloadLoading = false,
  initialLoadingComponent,
  paginatedLoadingComponent,
  paginatedLoadingMode = "loader",
  paginatedSkeletonCount = 3,
  paginatedSkeletonItem,
  autoLoadLimit = Infinity,
  manualLoadComponent = (onClick: () => void, isLoading: boolean) => (
    <SecondaryButton
      text="Carregar mais"
      variant="filledBlack"
      onClick={onClick}
      width="220px"
      disabled={isLoading}
    />
  ),
  threshold = 5,
  loadMoreThrottleMs = 300,
  className,
  containerStyle,
  isEmpty,
  emptyComponent,
  paginatedSentinelHeight,
}: VirtualizedListProps<T> & { gap?: number; paginatedSentinelHeight?: number }) {
  const parentRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const resizeObserversRef = useRef<Map<number, ResizeObserver>>(new Map());
  const elementRefMap = useRef<Map<number, Element | null>>(new Map());

  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  const [localInitialVisible, setLocalInitialVisible] = useState(false);
  const [localPaginatedVisible, setLocalPaginatedVisible] = useState(false);
  const initialTimerRef = useRef<number | null>(null);
  const paginatedTimerRef = useRef<number | null>(null);
  const initialStartRef = useRef<number | null>(null);
  const paginatedStartRef = useRef<number | null>(null);

  const totalRows = useMemo(() => items.length + (hasMore ? 1 : 0), [items.length, hasMore]);

  const estimatedItem = itemHeight ?? 140;
  const rowVirtualizer = useVirtualizer({
    count: totalRows,
    estimateSize: () => estimatedItem + gap,
    overscan,
    getScrollElement: () => {
      if (typeof document === "undefined") return null;
      return height ? parentRef.current : document.scrollingElement;
    },
  });

  // CRITICAL FIX: Force remeasure quando itemHeight muda
  const prevItemHeightRef = useRef(itemHeight);
  useEffect(() => {
    if (prevItemHeightRef.current !== itemHeight) {
      prevItemHeightRef.current = itemHeight;
      // Force full remeasure
      rowVirtualizer.measure();
    }
  }, [itemHeight, rowVirtualizer]);

  const measureElementOrFull = useCallback(
    (el?: Element | null) => {
      try {
        if (el && typeof rowVirtualizer.measureElement === "function") {
          rowVirtualizer.measureElement(el);
        } else {
          rowVirtualizer.measure();
        }
      } catch {
        rowVirtualizer.measure();
      }
    },
    [rowVirtualizer]
  );

  const triggerLoadMore = useCallback(
    (opts?: { reason?: "auto" | "manual" }) => {
      if (!hasMore || isLoadingMore || !onLoadMore) return false;
      const now = Date.now();
      if (now - lastCallRef.current < loadMoreThrottleMs) return false;
      lastCallRef.current = now;
      if (opts?.reason === "auto") autoLoadCountRef.current += 1;

      paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
      if (paginatedTimerRef.current) {
        window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = null;
      }

      onLoadMore();
      return true;
    },
    [hasMore, isLoadingMore, onLoadMore, loadMoreThrottleMs]
  );

  const shouldVirtualize = !!height;
  const attachSentinel = useCallback(
    (el: HTMLDivElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
      sentinelRef.current = el;
      if (!el || !hasMore) return;

      const root = shouldVirtualize ? parentRef.current : null;
      const rootMargin = "300px";
      observerRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (autoLoadCountRef.current < autoLoadLimit) {
                triggerLoadMore({ reason: "auto" });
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
    const roMap = resizeObserversRef.current;
    const elemMap = elementRefMap.current;
    const obsRef = observerRef;
    return () => {
      if (obsRef.current) {
        obsRef.current.disconnect();
        obsRef.current = null;
      }
      roMap.forEach((o) => o.disconnect());
      roMap.clear();
      elemMap.clear();
    };
  }, []);

  useEffect(() => {
    if (items.length < prevItemsLengthRef.current) autoLoadCountRef.current = 0;
    prevItemsLengthRef.current = items.length;
  }, [items.length]);

  useEffect(() => {
    if (initialTimerRef.current) {
      window.clearTimeout(initialTimerRef.current);
      initialTimerRef.current = null;
    }
    if (initialLoading) {
      initialStartRef.current = Date.now();
      setLocalInitialVisible(true);
      return;
    }
    if (initialStartRef.current) {
      const elapsed = Date.now() - initialStartRef.current;
      const remain = Math.max(0, loadMoreThrottleMs - elapsed);
      if (remain <= 0) {
        setLocalInitialVisible(false);
        initialStartRef.current = null;
      } else {
        initialTimerRef.current = window.setTimeout(() => {
          setLocalInitialVisible(false);
          initialTimerRef.current = null;
          initialStartRef.current = null;
        }, remain);
      }
    } else {
      setLocalInitialVisible(false);
    }
    return () => {
      if (initialTimerRef.current) {
        window.clearTimeout(initialTimerRef.current);
        initialTimerRef.current = null;
      }
    };
  }, [initialLoading, loadMoreThrottleMs]);

  useEffect(() => {
    if (paginatedTimerRef.current) {
      window.clearTimeout(paginatedTimerRef.current);
      paginatedTimerRef.current = null;
    }
    if (isLoadingMore || reloadLoading) {
      if (!paginatedStartRef.current) paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
      return;
    }
    if (paginatedStartRef.current) {
      const elapsed = Date.now() - paginatedStartRef.current;
      const remain = Math.max(0, loadMoreThrottleMs - elapsed);
      if (remain <= 0) {
        setLocalPaginatedVisible(false);
        paginatedStartRef.current = null;
      } else {
        paginatedTimerRef.current = window.setTimeout(() => {
          setLocalPaginatedVisible(false);
          paginatedTimerRef.current = null;
          paginatedStartRef.current = null;
        }, remain);
      }
    } else {
      setLocalPaginatedVisible(false);
    }
    return () => {
      if (paginatedTimerRef.current) {
        window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = null;
      }
    };
  }, [isLoadingMore, reloadLoading, loadMoreThrottleMs]);

  useEffect(() => {
    if (!hasMore) return;
    const vItems = rowVirtualizer.getVirtualItems();
    if (!vItems || vItems.length === 0) return;
    const lastVirtual = vItems[vItems.length - 1];
    const lastIndex = lastVirtual.index;
    if (lastIndex >= items.length - 1 - threshold && autoLoadCountRef.current < autoLoadLimit) {
      triggerLoadMore({ reason: "auto" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowVirtualizer.getVirtualItems(), items.length, hasMore, threshold, autoLoadLimit]);

  useEffect(() => {
    if (!shouldVirtualize || !hasMore || !parentRef.current || autoLoadCountRef.current >= autoLoadLimit) return;
    const container = parentRef.current;
    const onScroll = () => {
      if (isLoadingMore) return;
      const { scrollTop, scrollHeight, clientHeight } = container;
      const ratio = (scrollTop + clientHeight) / scrollHeight;
      if (ratio >= 0.85) {
        triggerLoadMore({ reason: "auto" });
      }
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [shouldVirtualize, hasMore, isLoadingMore, autoLoadLimit, triggerLoadMore]);

  const itemRefCallback = useCallback(
    (index: number) =>
      (el: Element | null) => {
        elementRefMap.current.set(index, el);

        // CRITICAL: Sempre desconecta observer anterior
        const prevObserver = resizeObserversRef.current.get(index);
        if (prevObserver) {
          prevObserver.disconnect();
          resizeObserversRef.current.delete(index);
        }

        if (!el) return;

        // Se itemHeight é fornecido, apenas mede uma vez e não observa
        if (itemHeight) {
          measureElementOrFull(el);
          return;
        }

        // Sem itemHeight: usa ResizeObserver
        const ro = new ResizeObserver(() => {
          measureElementOrFull(el);
        });
        ro.observe(el);
        resizeObserversRef.current.set(index, ro);

        // Medição imediata
        measureElementOrFull(el);
      },
    [itemHeight, measureElementOrFull]
  );

  const showLoaderItem = isLoadingMore || reloadLoading || localPaginatedVisible;
  const manualSentinelActive = hasMore && !showLoaderItem && autoLoadCountRef.current >= autoLoadLimit;
  const totalSize = rowVirtualizer.getTotalSize();

  if (initialLoading || localInitialVisible) {
    const mergedStyle: React.CSSProperties = {
      ...(height ? { height, overflow: "auto" } : {}),
      ...(containerStyle ?? {}),
    };
    return <div style={mergedStyle}>{initialLoadingComponent ?? <SkeletonCardList />}</div>;
  }

  const isListEmpty = isEmpty ?? (!initialLoading && items.length === 0);
  if (isListEmpty) {
    const mergedStyle: React.CSSProperties = {
      ...(height ? { height, overflow: "auto" } : {}),
      ...(containerStyle ?? {}),
    };
    return (
      <div ref={parentRef} style={mergedStyle} className={clsx(styles.emptyWrapper, className)}>
        {emptyComponent ?? (
          <div className={clsx(styles.defaultEmpty)}>
            <div className={styles.emptyIcon} />
            <p>Nenhum item encontrado.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={parentRef}
      style={{
        ...(height ? { height, overflow: "auto" } : {}),
        ...(containerStyle ?? {}),
      }}
      className={className}
    >
      <div style={{ height: totalSize, position: "relative" }}>
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const index = virtualRow.index;
          const top = virtualRow.start;
          const size = virtualRow.size;

          if (index >= items.length) {
            const footerHeight = paginatedSentinelHeight ?? itemHeight ?? estimatedItem;
            const totalFooterHeight = footerHeight;
            if (showLoaderItem) {
              return (
                <div
                  key={`footer-${index}`}
                  style={{
                    position: "absolute",
                    top,
                    height: totalFooterHeight,
                    left: 0,
                    right: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 8,
                    boxSizing: "border-box",
                  }}
                >
                  {paginatedLoadingMode === "loader"
                    ? paginatedLoadingComponent ?? <div>Carregando…</div>
                    : Array.from({ length: paginatedSkeletonCount }).map((_, i) =>
                        typeof paginatedSkeletonItem === "function" ? paginatedSkeletonItem(i) : <div key={i} style={{ height: itemHeight ?? estimatedItem }} />
                      )}
                  <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
                </div>
              );
            }

            if (manualSentinelActive) {
              return (
                <div
                  key={`manual-${index}`}
                  style={{
                    position: "absolute",
                    top,
                    height: totalFooterHeight,
                    left: 0,
                    right: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 8,
                    boxSizing: "border-box",
                  }}
                >
                  {typeof manualLoadComponent === "function" ? (manualLoadComponent as ManualLoadRenderer)(() => triggerLoadMore({ reason: "manual" }), !!isLoadingMore) : manualLoadComponent}
                  <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
                </div>
              );
            }

            return (
              <div key={`footer-empty-${index}`} style={{ position: "absolute", top, height: totalFooterHeight, left: 0, right: 0, boxSizing: "border-box" }}>
                <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
              </div>
            );
          }

          const item = items[index];

          return (
            <div
              key={index}
              ref={itemRefCallback(index)}
              data-index={index}
              data-virtual-index={index}
              style={{
                position: "absolute",
                top,
                height: size,
                left: 0,
                right: 0,
                padding: `${gap / 2}px 0`,
                boxSizing: "border-box",
                overflow: "visible",
              }}
            >
              <div
                style={{
                  height: itemHeight ? itemHeight : undefined,
                  boxSizing: "border-box",
                  width: "100%",
                }}
              >
                {item ? renderItem(item, index) : null}
              </div>
            </div>
          );
        })}

        <div style={{ position: "absolute", top: Math.max(0, totalSize - 2), left: 0, width: "100%", height: 2, pointerEvents: "none" }}>
          <div ref={attachSentinel} style={{ width: "100%", height: "100%" }} />
        </div>
      </div>
    </div>
  );
}