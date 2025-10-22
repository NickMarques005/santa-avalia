// src/shared/components/grid/VirtualizedGrid.tsx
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
    <SecondaryButton text="Carregar mais" variant="filledBlack" onClick={onClick} width="220px" />
  )) as ManualLoadRenderer,
  className,
  containerStyle,
  loadMoreThrottleMs = 300,
  isEmpty,
  emptyComponent,
  footerBufferHeight = 0,
  paginatedSentinelHeight = 0,
}: VirtualizedGridProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  // timers e visibilidades mínimas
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
    const cols = Math.max(1, Math.floor(availableWidth / itemWidthWithGap));
    setColumns(cols);
  }, [minCardWidth, gap]);

  useEffect(() => {
    updateColumns();
    if (!containerRef.current) return;
    const ro = new ResizeObserver(() => updateColumns());
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [updateColumns]);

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

      // mostrar paginated loader localmente
      paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
      if (paginatedTimerRef.current) {
        window.clearTimeout(paginatedTimerRef.current);
        paginatedTimerRef.current = null;
      }

      // debug
      console.log("triggerLoadMore called", { reason, lastCall: lastCallRef.current, autoLoadCount: autoLoadCountRef.current });

      loadMore();
      return true;
    },
    [hasMore, isLoadingMore, loadMore, loadMoreThrottleMs]
  );

  // reset contador se items diminuem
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

  // garante que o observer é recriado exatamente quando o sentinel aparece no DOM
  const attachSentinel = useCallback(
    (el: HTMLDivElement | null) => {
      // disconnect previous observer
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
      sentinelRef.current = el;

      // se não temos sentinel ou não devemos observar, aborta
      if (!el || !hasMore) return;

      // root: se virtualizado, usamos o container; se não, usamos viewport (null)
      const root = shouldVirtualize ? containerRef.current : null;
      const rootMargin = "300px"; // dispara antes de chegar no final (tune isso)

      observerRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              // log para debugging quando detectar fim da grid
              // inclui info útil: bounding box e índice atual dos itens virtuais (se aplicável)
              console.log("📍 sentinel intersecting", {
                isVirtualized: shouldVirtualize,
                entry,
                virtualItems: shouldVirtualize ? virtualizer.getVirtualItems() : undefined,
                rowsCount: rows.length,
                autoLoadCount: autoLoadCountRef.current,
              });

              if (hasMore && autoLoadCountRef.current < autoLoadLimit) {
                triggerLoadMore("auto");
              }
            } else {
              console.log("sentinel not intersecting", entry);
            }
          }
        },
        { root, rootMargin, threshold: 0.01 }
      );

      observerRef.current.observe(el);
    },
    [hasMore, shouldVirtualize, triggerLoadMore, autoLoadLimit, virtualizer, rows.length]
  );

  // garante cleanup do observer no unmount
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, []);

  // ---------- fallback via virtual items: se virtualizer mostra próximos indices -> trigger ----------
  useEffect(() => {
    if (!shouldVirtualize || !hasMore || autoLoadCountRef.current >= autoLoadLimit || isLoadingMore) return;
    const virtualItems = virtualizer.getVirtualItems();
    if (!virtualItems || virtualItems.length === 0) return;
    const lastVirtual = virtualItems[virtualItems.length - 1];
    if (!lastVirtual) return;

    // Se os últimos 3 rows estão visíveis (considerando overscan), tentamos carregar
    const triggerThreshold = Math.max(0, rows.length - 3);
    if (lastVirtual.index >= triggerThreshold) {
      console.log("virtual fallback trigger", { lastVirtualIndex: lastVirtual.index, triggerThreshold, rowsLength: rows.length });
      triggerLoadMore("auto");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [virtualizer.getVirtualItems(), rows.length, shouldVirtualize, hasMore, isLoadingMore, autoLoadLimit]);

  // ---------- fallback scroll listener (virtualized mode) ----------
  useEffect(() => {
    if (!shouldVirtualize || !hasMore || !containerRef.current || autoLoadCountRef.current >= autoLoadLimit) return;
    const container = containerRef.current;
    const handleScroll = () => {
      if (isLoadingMore) return;
      const { scrollTop, scrollHeight, clientHeight } = container;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;
      if (scrollPercentage >= 0.85) {
        console.log("📜 scroll fallback trigger", { scrollPercentage: Math.round(scrollPercentage * 100) });
        triggerLoadMore("auto");
      }
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [shouldVirtualize, hasMore, isLoadingMore, autoLoadLimit, triggerLoadMore]);

  // ---------- renderRow helper ----------
  const renderRow = useCallback(
    (rowIndex: number, style: React.CSSProperties) => {
      // footer row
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
              {/* sentinel (garante que existe mesmo se mostramos loader) */}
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

        // footer vazio: ainda colocamos sentinel
        return (
          <div style={{ ...style, height: totalFooterHeight }} key="footer-empty">
            <div ref={attachSentinel} style={{ width: "100%", height: 1, pointerEvents: "none" }} />
          </div>
        );
      }

      // row normal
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

  // ---------- prioridade initial / empty ----------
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

  // ---------- render não virtualizado ----------
  if (!shouldVirtualize) {
    return (
      <div ref={containerRef} className={className} style={{ height: containerHeight, ...(containerStyle ?? {}) }}>
        {rows.map((_, rowIndex) => (
          <React.Fragment key={`frag-${rowIndex}`}>{renderRow(rowIndex, { height: rowHeight + gap })}</React.Fragment>
        ))}

        {/* Footer (fora do map) — sentinel incluído nas variantes acima */}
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

  // ---------- render virtualizado ----------
  return (
    <div ref={containerRef} className={className} style={{ height: containerHeight, overflow: "auto", ...(containerStyle ?? {}) }}>
      <div style={{ height: `${virtualizer.getTotalSize()}px`, width: "100%", position: "relative" }}>
        {virtualizer.getVirtualItems().map((virtualRow) => (
          <div key={virtualRow.key} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: `${virtualRow.size}px`, transform: `translateY(${virtualRow.start}px)` }}>
            {renderRow(virtualRow.index, { height: virtualRow.size })}
          </div>
        ))}

        {/* sentinel absoluto no final do conteúdo virtualizado */}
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