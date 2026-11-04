import Button from "@/shared/components/controls/toggle/button/Button";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import clsx from "clsx";
import type { VirtualizedListProps, ManualLoadRenderer } from "./types";
import styles from "./VirtualizedList.module.scss";
import SkeletonCardList from "../../../feedback/skeleton/list/SkeletonCardList";
import {
  findScrollAncestor,
  getVirtualizerScrollMargin,
} from "@/shared/utils/ui/scroll/getScrollAncestor";

export default function VirtualizedList<T>({
  items,
  height,
  itemHeight,
  gap = 12,
  overscan = 5,
  renderItem,
  getItemKey,
  scrollToIndex,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
  initialLoading = false,
  reloadLoading = false,
  initialLoadingComponent,
  skeletonItem,
  initialSkeletonCount = 6,
  paginatedLoadingComponent,
  paginatedLoadingMode = "loader",
  paginatedSkeletonCount = 3,
  paginatedSkeletonItem,
  autoLoadLimit = Infinity,
  manualLoadComponent = (onClick: () => void, isLoading: boolean) => (
    <Button
      scheme="neutral"
      onClick={onClick}
      disabled={isLoading}
      width="220px"
    >
      Carregar mais
    </Button>
  ),
  threshold = 5,
  loadMoreThrottleMs = 300,
  className,
  containerStyle,
  isEmpty,
  emptyComponent,
  paginatedSentinelHeight,
  onVisibleItemsChange,
  visibilityRootMargin = 16,
}: VirtualizedListProps<T> & {
  gap?: number;
  paginatedSentinelHeight?: number;
}) {
  const parentRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Modo "window" (sem `height`): o scroll real quase sempre acontece num
  // ancestral com overflow-y:auto (ex: .desktopContent/.appContent do shell
  // do app, que são height:100vh com scroll interno), não no document — por
  // isso subimos a árvore (findScrollAncestor) em vez de assumir
  // document.scrollingElement, senão o virtualizer nunca recebe evento de
  // scroll real e trava no range calculado no mount. scrollMargin compensa
  // a distância entre o topo desse scroll container e o topo deste
  // componente (ou do document, no fallback).
  const [scrollMargin, setScrollMargin] = useState(0);
  const scrollAncestorRef = useRef<HTMLElement | null>(null);

  const measureScrollMargin = useCallback(() => {
    const container = parentRef.current;
    if (!container) return;
    if (height) {
      setScrollMargin(container.offsetTop);
      return;
    }
    const scrollAncestor = findScrollAncestor(container);
    scrollAncestorRef.current = scrollAncestor;
    setScrollMargin(getVirtualizerScrollMargin(container, scrollAncestor));
  }, [height]);

  useLayoutEffect(() => {
    measureScrollMargin();
    window.addEventListener("resize", measureScrollMargin);
    return () => window.removeEventListener("resize", measureScrollMargin);
  }, [measureScrollMargin]);

  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  const [localInitialVisible, setLocalInitialVisible] = useState(false);
  const [localPaginatedVisible, setLocalPaginatedVisible] = useState(false);
  const initialTimerRef = useRef<number | null>(null);
  const paginatedTimerRef = useRef<number | null>(null);
  const initialStartRef = useRef<number | null>(null);
  const paginatedStartRef = useRef<number | null>(null);

  const prevVisibleIndicesRef = useRef<string>("");

  const visibilityObserverRef = useRef<IntersectionObserver | null>(null);
  const visibleIndicesSetRef = useRef<Set<number>>(new Set());
  const observedElementsRef = useRef<Map<number, HTMLElement>>(new Map());

  const itemsLengthRef = useRef(items.length);
  
  useEffect(() => {
    itemsLengthRef.current = items.length;
  }, [items.length]);

  const totalRows = useMemo(
    () => items.length + (hasMore ? 1 : 0),
    [items.length, hasMore],
  );

  const estimatedItem = itemHeight ?? 80;

  // paginatedSkeletonItem tem prioridade; skeletonItem cai como fallback
  const resolvedPaginatedSkeletonItem = paginatedSkeletonItem ?? skeletonItem;

  const effectiveScrollMargin = height ? 0 : scrollMargin;

  const rowVirtualizer = useVirtualizer({
    count: totalRows,
    estimateSize: () => (itemHeight ?? estimatedItem) + gap,
    overscan,
    getScrollElement: () => {
      if (typeof document === "undefined") return null;
      if (height) return parentRef.current;
      return scrollAncestorRef.current ?? document.scrollingElement;
    },
    scrollMargin: effectiveScrollMargin,
    getItemKey: (index) => (getItemKey && index < items.length ? getItemKey(items[index], index) : index),
    measureElement:
      typeof window !== "undefined"
        ? (el) => (el as HTMLElement).offsetHeight
        : undefined,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalSize = rowVirtualizer.getTotalSize();

  useEffect(() => {
    if (scrollToIndex) rowVirtualizer.scrollToIndex(scrollToIndex.index, { align: "start" });
    // só quando o pedido de rolagem muda — o virtualizer é estável
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollToIndex]);

  const setupVisibilityObserver = useCallback(
    (container: HTMLDivElement) => {
      visibilityObserverRef.current?.disconnect();
      visibilityObserverRef.current = null;
      visibleIndicesSetRef.current.clear();

      if (!onVisibleItemsChange) return;

      visibilityObserverRef.current = new IntersectionObserver(
        (entries) => {
          let changed = false;
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            const index = parseInt(el.dataset.index ?? "-1", 10);
            if (index < 0 || index >= itemsLengthRef.current) continue;
            if (entry.isIntersecting) {
              if (!visibleIndicesSetRef.current.has(index)) {
                visibleIndicesSetRef.current.add(index);
                changed = true;
              }
            } else {
              if (visibleIndicesSetRef.current.has(index)) {
                visibleIndicesSetRef.current.delete(index);
                changed = true;
              }
            }
          }
          if (!changed) return;
          const visibleIndices = Array.from(visibleIndicesSetRef.current).sort(
            (a, b) => a - b,
          );
          const key = visibleIndices.join(",");
          if (key === prevVisibleIndicesRef.current) return;
          prevVisibleIndicesRef.current = key;
          onVisibleItemsChange(visibleIndices);
        },
        {
          root: container,
          threshold: 0,
          rootMargin: `-${visibilityRootMargin}px 0px -${visibilityRootMargin}px 0px`,
        },
      );

      observedElementsRef.current.forEach((el) => {
        visibilityObserverRef.current?.observe(el);
      });
    },
    [onVisibleItemsChange, visibilityRootMargin],
  );

  const containerRefCallback = useCallback(
    (el: HTMLDivElement | null) => {
      parentRef.current = el;
      if (el) {
        setupVisibilityObserver(el);
        measureScrollMargin();
      } else {
        visibilityObserverRef.current?.disconnect();
        visibilityObserverRef.current = null;
        visibleIndicesSetRef.current.clear();
      }
    },
    [setupVisibilityObserver, measureScrollMargin],
  );

  useEffect(() => {
    if (!parentRef.current) return;
    setupVisibilityObserver(parentRef.current);
  }, [setupVisibilityObserver]);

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
    [hasMore, isLoadingMore, onLoadMore, loadMoreThrottleMs],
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
      observerRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (
              entry.isIntersecting &&
              autoLoadCountRef.current < autoLoadLimit
            ) {
              triggerLoadMore({ reason: "auto" });
            }
          }
        },
        { root, rootMargin: "300px", threshold: 0.01 },
      );
      observerRef.current.observe(el);
    },
    [hasMore, shouldVirtualize, triggerLoadMore, autoLoadLimit],
  );

  const getItemRef = useCallback(
    (index: number) => (el: Element | null) => {
      rowVirtualizer.measureElement(el);

      const prevEl = observedElementsRef.current.get(index);
      if (prevEl) {
        visibilityObserverRef.current?.unobserve(prevEl);
        observedElementsRef.current.delete(index);
      }

      if (el) {
        visibilityObserverRef.current?.observe(el);
        observedElementsRef.current.set(index, el as HTMLElement);
      } else {
        visibleIndicesSetRef.current.delete(index);
      }
    },
    [rowVirtualizer],
  );

  useEffect(() => {
    const obsRef = observerRef;
    return () => {
      obsRef.current?.disconnect();
      obsRef.current = null;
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
    if (!hasMore || virtualItems.length === 0) return;
    const lastIndex = virtualItems[virtualItems.length - 1].index;
    if (
      lastIndex >= items.length - 1 - threshold &&
      autoLoadCountRef.current < autoLoadLimit
    ) {
      triggerLoadMore({ reason: "auto" });
    }
  }, [
    virtualItems,
    items.length,
    hasMore,
    threshold,
    autoLoadLimit,
    triggerLoadMore,
  ]);

  useEffect(() => {
    if (
      !shouldVirtualize ||
      !hasMore ||
      !parentRef.current ||
      autoLoadCountRef.current >= autoLoadLimit
    )
      return;
    const container = parentRef.current;
    const onScroll = () => {
      if (isLoadingMore) return;
      const { scrollTop, scrollHeight, clientHeight } = container;
      if ((scrollTop + clientHeight) / scrollHeight >= 0.85) {
        triggerLoadMore({ reason: "auto" });
      }
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, [
    shouldVirtualize,
    hasMore,
    isLoadingMore,
    autoLoadLimit,
    triggerLoadMore,
  ]);

  // skeleton inicial: cada item recebe height: itemHeight + gap (com border-box)
  // para que cards com height: 100% preencham o mesmo espaço que o card real
  const renderSkeletonList = useCallback(() => {
    if (!skeletonItem) return null;
    return (
      <div>
        {Array.from({ length: initialSkeletonCount }).map((_, i) => (
          <div
            key={i}
            style={{
              paddingBottom: gap,
              boxSizing: "border-box",
              ...(itemHeight != null ? { minHeight: itemHeight + gap } : {}),
            }}
          >
            {typeof skeletonItem === "function"
              ? skeletonItem(i)
              : skeletonItem}
          </div>
        ))}
      </div>
    );
  }, [skeletonItem, initialSkeletonCount, itemHeight, gap]);

  const showLoaderItem =
    isLoadingMore || reloadLoading || localPaginatedVisible;
  const manualSentinelActive =
    hasMore && !showLoaderItem && autoLoadCountRef.current >= autoLoadLimit;

  if (initialLoading || localInitialVisible) {
    const mergedStyle: React.CSSProperties = {
      ...(height ? { height, overflow: "hidden" } : {}),
      ...(containerStyle ?? {}),
    };
    return (
      <div style={mergedStyle}>
        {/* prioridade: override manual > skeleton interno > SkeletonCardList padrão */}
        {initialLoadingComponent ??
          (skeletonItem ? renderSkeletonList() : <SkeletonCardList />)}
      </div>
    );
  }

  const isListEmpty = isEmpty ?? (!initialLoading && items.length === 0);
  if (isListEmpty) {
    const mergedStyle: React.CSSProperties = {
      ...(height ? { height, overflow: "auto" } : {}),
      ...(containerStyle ?? {}),
    };
    return (
      <div
        ref={parentRef}
        style={mergedStyle}
        className={clsx(styles.emptyWrapper, className)}
      >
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
      ref={containerRefCallback}
      style={{
        ...(height ? { height, overflow: "auto" } : {}),
        ...(containerStyle ?? {}),
      }}
      className={className}
    >
      <div style={{ height: totalSize, position: "relative" }}>
        {virtualItems.map((virtualRow) => {
          const index = virtualRow.index;
          const top = virtualRow.start - effectiveScrollMargin;

          if (index >= items.length) {
            const footerHeight =
              paginatedSentinelHeight ?? itemHeight ?? estimatedItem;

            if (showLoaderItem) {
              return (
                <div
                  key={`footer-${index}`}
                  style={{
                    position: "absolute",
                    top,
                    height: footerHeight,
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
                    ? (paginatedLoadingComponent ?? <div>Carregando…</div>)
                    : Array.from({ length: paginatedSkeletonCount }).map(
                        (_, i) => {
                          const resolved = resolvedPaginatedSkeletonItem;
                          if (!resolved) {
                            return (
                              <div
                                key={i}
                                style={{ minHeight: itemHeight ?? estimatedItem }}
                              />
                            );
                          }
                          const node =
                            typeof resolved === "function"
                              ? resolved(i)
                              : resolved;
                          return (
                            <div
                              key={i}
                              style={{ minHeight: itemHeight ?? estimatedItem }}
                            >
                              {node}
                            </div>
                          );
                        },
                      )}
                  <div
                    ref={attachSentinel}
                    style={{ width: "100%", height: 1, pointerEvents: "none" }}
                  />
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
                    height: footerHeight,
                    left: 0,
                    right: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 8,
                    boxSizing: "border-box",
                  }}
                >
                  {typeof manualLoadComponent === "function"
                    ? (manualLoadComponent as ManualLoadRenderer)(
                        () => triggerLoadMore({ reason: "manual" }),
                        !!isLoadingMore,
                      )
                    : manualLoadComponent}
                  <div
                    ref={attachSentinel}
                    style={{ width: "100%", height: 1, pointerEvents: "none" }}
                  />
                </div>
              );
            }

            return (
              <div
                key={`footer-empty-${index}`}
                style={{
                  position: "absolute",
                  top,
                  height: footerHeight,
                  left: 0,
                  right: 0,
                  boxSizing: "border-box",
                }}
              >
                <div
                  ref={attachSentinel}
                  style={{ width: "100%", height: 1, pointerEvents: "none" }}
                />
              </div>
            );
          }

          const item = items[index];

          return (
            <div
              key={getItemKey ? getItemKey(item, index) : index}
              ref={getItemRef(index)}
              data-index={index}
              style={{
                position: "absolute",
                top,
                left: 0,
                right: 0,
                paddingBottom: gap,
                boxSizing: "border-box",
              }}
            >
              {item ? renderItem(item, index) : null}
            </div>
          );
        })}

        <div
          style={{
            position: "absolute",
            top: Math.max(0, totalSize - 2),
            left: 0,
            width: "100%",
            height: 2,
            pointerEvents: "none",
          }}
        >
          <div ref={attachSentinel} style={{ width: "100%", height: "100%" }} />
        </div>
      </div>
    </div>
  );
}
