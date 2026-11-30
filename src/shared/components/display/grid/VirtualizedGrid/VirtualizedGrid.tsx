import Button from "@/shared/components/controls/toggle/button/Button";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import clsx from "clsx";
import type { VirtualizedGridProps, ManualLoadRenderer } from "./types";
import styles from "./VirtualizedGrid.module.scss";
import {
  findScrollAncestor,
  getVirtualizerScrollMargin,
} from "@/shared/utils/ui/scroll/getScrollAncestor";

export default function VirtualizedGrid<T extends object>({
  items,
  renderCard,
  height,
  enableWindowScroll = false,
  rowHeight = 250,
  minCardWidth = 220,
  gap = 16,
  overscan = 2,
  isFullWidthItem,
  renderFullWidthItem,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  reloadLoading = false,
  initialLoading = false,
  initialLoadingComponent,
  skeletonItem,
  initialSkeletonCount = 2,
  paginatedLoadingComponent,
  paginatedLoadingMode = "loader",
  paginatedSkeletonRows = 1,
  paginatedSkeletonItem,
  autoLoadLimit = Infinity,
  manualLoadComponent = ((onClick: () => void) => (
    <Button scheme="neutral" onClick={onClick} width="220px">
      Carregar mais
    </Button>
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
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

  // Modo "window" (sem `height`, `enableWindowScroll`): o scroll real quase
  // sempre acontece num ancestral com overflow-y:auto (ex:
  // .desktopContent/.appContent do shell do app, height:100vh com scroll
  // interno), não no document — por isso subimos a árvore
  // (findScrollAncestor) em vez de assumir document.scrollingElement, senão
  // o virtualizer nunca recebe evento de scroll real e trava no range
  // calculado no mount. scrollMargin compensa a distância entre o topo
  // desse scroll container e o topo deste componente (ou do document, no
  // fallback).
  const [scrollMargin, setScrollMargin] = useState(0);
  const scrollAncestorRef = useRef<HTMLElement | null>(null);

  const measureScrollMargin = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const scrollAncestor = findScrollAncestor(container);
    scrollAncestorRef.current = scrollAncestor;
    setScrollMargin(getVirtualizerScrollMargin(container, scrollAncestor));
  }, []);

  const updateColumns = useCallback(() => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    setContainerWidth(width);
    const availableWidth = Math.max(0, width - gap);
    const itemWidthWithGap = Math.max(1, minCardWidth) + gap;
    const calculatedCols = Math.max(
      1,
      Math.floor(availableWidth / itemWidthWithGap),
    );
    setColumns(Math.max(1, Math.min(maxColumns, calculatedCols)));
  }, [minCardWidth, gap, maxColumns]);

  useEffect(() => {
    updateColumns();
    measureScrollMargin();
    if (!containerRef.current) return;
    const ro = new ResizeObserver(() => {
      updateColumns();
      measureScrollMargin();
    });
    ro.observe(containerRef.current);
    window.addEventListener("resize", measureScrollMargin);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureScrollMargin);
    };
  }, [updateColumns, maxColumns, measureScrollMargin]);

  const rows = useMemo(() => {
    if (!isFullWidthItem) {
      const out: T[][] = [];
      for (let i = 0; i < items.length; i += columns)
        out.push(items.slice(i, i + columns));
      return out;
    }
    const out: T[][] = [];
    let current: T[] = [];
    for (const item of items) {
      if (isFullWidthItem(item)) {
        if (current.length) {
          out.push(current);
          current = [];
        }
        out.push([item]); // linha solteira de largura total
        continue;
      }
      current.push(item);
      if (current.length === columns) {
        out.push(current);
        current = [];
      }
    }
    if (current.length) out.push(current);
    return out;
  }, [items, columns, isFullWidthItem]);

  // true quando o skeleton paginado está visível
  const isSkeletonLoading =
    localPaginatedVisible && paginatedLoadingMode === "skeleton";

  // skeleton card resolvido: paginatedSkeletonItem tem prioridade sobre skeletonItem
  const resolvedSkeletonCard = paginatedSkeletonItem ?? skeletonItem;

  // quando o último row real é incompleto, ele já conta como 1 linha skeleton (preenchida por fillers)
  // então precisamos de 1 row a menos de skeleton puro no footer
  const lastRowIsFullWidth =
    rows.length > 0 &&
    rows[rows.length - 1]?.length === 1 &&
    !!isFullWidthItem?.(rows[rows.length - 1]![0]);
  const lastRowIsIncomplete =
    isSkeletonLoading &&
    rows.length > 0 &&
    !lastRowIsFullWidth &&
    (rows[rows.length - 1]?.length ?? 0) < columns;
  const skeletonExtraRows = isSkeletonLoading
    ? Math.max(1, paginatedSkeletonRows) - (lastRowIsIncomplete ? 1 : 0)
    : 0;
  // linhas extras além dos dados: skeletonExtraRows skeleton rows ou 1 linha footer (loader/manual/sentinel)
  // mínimo de 1 quando hasMore para garantir que o sentinel sempre seja montado
  const footerRows = !hasMore
    ? 0
    : isSkeletonLoading
      ? Math.max(1, skeletonExtraRows)
      : 1;
  const totalRows = rows.length + footerRows;

  // mantém o loading inicial visível por pelo menos loadMoreThrottleMs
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
        if (initialTimerRef.current)
          window.clearTimeout(initialTimerRef.current);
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

  // mantém o loading paginado visível por pelo menos loadMoreThrottleMs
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
        if (paginatedTimerRef.current)
          window.clearTimeout(paginatedTimerRef.current);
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
    [hasMore, isLoadingMore, loadMore, loadMoreThrottleMs],
  );

  useEffect(() => {
    if (items.length < prevItemsLengthRef.current) autoLoadCountRef.current = 0;
    prevItemsLengthRef.current = items.length;
  }, [items.length]);

  // "container": height numérico, scroll interno virtualizado.
  // "window": height omitido + enableWindowScroll, virtualiza contra o
  // ancestral que realmente rola (findScrollAncestor, com fallback pra
  // document.scrollingElement), sem container interno com overflow —
  // mesmo padrão já usado em VirtualizedList.
  // "none": não virtualiza (comportamento padrão inalterado).
  const scrollMode: "container" | "window" | "none" =
    typeof height === "number" ? "container" : enableWindowScroll ? "window" : "none";

  const effectiveScrollMargin = scrollMode === "window" ? scrollMargin : 0;

  // measureElement: mede altura real de cada linha para manter o virtualizer sincronizado
  const virtualizer = useVirtualizer({
    count: totalRows,
    getScrollElement: () => {
      if (scrollMode === "container") return containerRef.current;
      if (scrollMode === "window") {
        if (typeof document === "undefined") return null;
        return scrollAncestorRef.current ?? document.scrollingElement;
      }
      return null;
    },
    estimateSize: () => rowHeight + gap,
    overscan,
    scrollMargin: effectiveScrollMargin,
    measureElement:
      typeof window !== "undefined"
        ? (el) => (el as HTMLElement).offsetHeight
        : undefined,
  });

  const shouldVirtualize = scrollMode !== "none";

  const attachSentinel = useCallback(
    (el: HTMLDivElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
      sentinelRef.current = el;
      if (!el || !hasMore) return;
      // root só é o container quando ele próprio tem overflow:auto (modo
      // "container"); em modo "window"/"none" o observer usa a viewport.
      const root = scrollMode === "container" ? containerRef.current : null;
      observerRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (
              entry.isIntersecting &&
              autoLoadCountRef.current < autoLoadLimit
            ) {
              triggerLoadMore("auto");
            }
          }
        },
        { root, rootMargin: "300px", threshold: 0.01 },
      );
      observerRef.current.observe(el);
    },
    [hasMore, scrollMode, triggerLoadMore, autoLoadLimit],
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
    };
  }, []);

  // dispara load ao aproximar do final da lista virtualizada
  useEffect(() => {
    if (
      !shouldVirtualize ||
      !hasMore ||
      autoLoadCountRef.current >= autoLoadLimit ||
      isLoadingMore
    )
      return;
    const virtualItems = virtualizer.getVirtualItems();
    if (!virtualItems.length) return;
    const lastVirtual = virtualItems[virtualItems.length - 1];
    if (!lastVirtual) return;
    if (lastVirtual.index >= Math.max(0, rows.length - 3))
      triggerLoadMore("auto");
  }, [
    virtualizer.getVirtualItems(),
    rows.length,
    shouldVirtualize,
    hasMore,
    isLoadingMore,
    autoLoadLimit,
    triggerLoadMore,
  ]);

  // dispara load por scroll no container virtualizado — só se aplica ao modo
  // "container" (scrollTop/scrollHeight do próprio container fazem sentido
  // só quando ele tem overflow:auto). No modo "window" o sentinel via
  // IntersectionObserver (attachSentinel, root: null) já cobre o load-more,
  // igual ao que VirtualizedList já faz nesse mesmo modo.
  useEffect(() => {
    if (
      scrollMode !== "container" ||
      !hasMore ||
      !containerRef.current ||
      autoLoadCountRef.current >= autoLoadLimit
    )
      return;
    const container = containerRef.current;
    const handleScroll = () => {
      if (isLoadingMore) return;
      const { scrollTop, scrollHeight, clientHeight } = container;
      if ((scrollTop + clientHeight) / scrollHeight >= 0.85)
        triggerLoadMore("auto");
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [
    scrollMode,
    hasMore,
    isLoadingMore,
    autoLoadLimit,
    triggerLoadMore,
  ]);

  // skeleton inicial: usa columns/gap/rowHeight calculados para bater com o grid real
  const renderSkeletonGrid = useCallback(() => {
    if (!skeletonItem) return null;
    const itemWidth =
      containerWidth > 0 && columns > 0
        ? (containerWidth - gap * (columns - 1)) / columns
        : rowHeight;
    return (
      <div>
        {Array.from({ length: initialSkeletonCount }).map((_, rowIdx) => (
          <div
            key={rowIdx}
            style={{
              display: "flex",
              gap,
              paddingBottom: gap,
              boxSizing: "border-box",
            }}
          >
            {Array.from({ length: columns }).map((_, colIdx) => {
              const idx = rowIdx * columns + colIdx;
              return (
                <div
                  key={colIdx}
                  style={{ width: itemWidth, height: rowHeight, flexShrink: 0 }}
                >
                  {typeof skeletonItem === "function"
                    ? skeletonItem(idx)
                    : skeletonItem}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  }, [
    skeletonItem,
    initialSkeletonCount,
    columns,
    containerWidth,
    gap,
    rowHeight,
  ]);

  // footer apenas para modos loader/manual/sentinel — skeleton não passa por aqui
  const renderFooter = useCallback(
    (keySuffix = "") => {
      const showLoader = localPaginatedVisible;
      const manualSentinelActive =
        hasMore && !showLoader && autoLoadCountRef.current >= autoLoadLimit;
      const footerHeight = paginatedSentinelHeight || rowHeight;
      const totalFooterHeight = footerHeight + (footerBufferHeight ?? 0);
      const wrapperStyle: React.CSSProperties = {
        display: "flex",
        flexDirection: "column",
        height: totalFooterHeight,
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        padding: `${gap / 2}px 0`,
        boxSizing: "border-box",
      };

      if (showLoader) {
        return (
          <div style={wrapperStyle} key={`footer-loader${keySuffix}`}>
            {paginatedLoadingComponent ?? <div>Carregando…</div>}
            <div
              ref={attachSentinel}
              style={{ width: "100%", height: 1, pointerEvents: "none" }}
            />
          </div>
        );
      }
      if (manualSentinelActive) {
        return (
          <div style={wrapperStyle} key={`footer-manual${keySuffix}`}>
            {typeof manualLoadComponent === "function"
              ? manualLoadComponent(
                  () => triggerLoadMore("manual"),
                  !!localPaginatedVisible,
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
        <div style={wrapperStyle} key={`footer-empty${keySuffix}`}>
          <div
            ref={attachSentinel}
            style={{ width: "100%", height: 1, pointerEvents: "none" }}
          />
        </div>
      );
    },
    [
      localPaginatedVisible,
      hasMore,
      paginatedSentinelHeight,
      rowHeight,
      footerBufferHeight,
      gap,
      paginatedLoadingComponent,
      manualLoadComponent,
      triggerLoadMore,
      autoLoadLimit,
      attachSentinel,
    ],
  );

  // renderRow trata dois tipos:
  // - dados (rowIndex < rows.length): cards reais + skeleton fillers no último row incompleto
  // - skeleton puro (rowIndex >= rows.length): coluna completa de skeletons; só chamado quando isSkeletonLoading
  const renderRow = useCallback(
    (rowIndex: number) => {
      const itemWidth =
        containerWidth > 0 && columns > 0
          ? (containerWidth - gap * (columns - 1)) / columns
          : 0;

      // linha de skeleton ou sentinel puro
      if (rowIndex >= rows.length) {
        // recalcula localmente para decidir quantas linhas skeleton reais existem
        const lastRealRowLen =
          rows.length > 0 ? (rows[rows.length - 1]?.length ?? 0) : 0;
        const rowIncomplete = isSkeletonLoading && lastRealRowLen < columns;
        const extraRows = isSkeletonLoading
          ? Math.max(1, paginatedSkeletonRows) - (rowIncomplete ? 1 : 0)
          : 0;
        const skeletonRowIdx = rowIndex - rows.length;

        // quando a linha incompleta absorveu a última slot skeleton, só monta o sentinel aqui
        if (skeletonRowIdx >= extraRows) {
          return (
            <div
              key="sentinel-only-row"
              style={{ height: 0, overflow: "hidden" }}
            >
              <div
                ref={attachSentinel}
                style={{ height: 1, pointerEvents: "none" }}
              />
            </div>
          );
        }

        const isLastSkeletonRow = skeletonRowIdx === extraRows - 1;
        return (
          <div
            key={`skeleton-row-${skeletonRowIdx}`}
            style={{
              display: "flex",
              flexDirection: "column",
              paddingBottom: gap,
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", gap }}>
              {Array.from({ length: columns }).map((_, colIdx) => {
                const idx = skeletonRowIdx * columns + colIdx;
                return (
                  <div
                    key={colIdx}
                    style={{
                      width: itemWidth,
                      height: rowHeight,
                      flexShrink: 0,
                    }}
                  >
                    {resolvedSkeletonCard ? (
                      typeof resolvedSkeletonCard === "function" ? (
                        resolvedSkeletonCard(idx)
                      ) : (
                        resolvedSkeletonCard
                      )
                    ) : (
                      <div
                        style={{
                          height: rowHeight,
                          background: "#f0f0f0",
                          borderRadius: 4,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            {/* sentinel no último row skeleton para disparar o próximo load */}
            {isLastSkeletonRow && (
              <div
                ref={attachSentinel}
                style={{ height: 1, pointerEvents: "none" }}
              />
            )}
          </div>
        );
      }

      // linha de dados
      const rowData = rows[rowIndex];
      if (!rowData) return null;

      // linha solteira de largura total (ex: cabeçalho de grupo) — nunca
      // recebe fillers de skeleton, renderiza via renderFullWidthItem
      if (rowData.length === 1 && isFullWidthItem?.(rowData[0]!)) {
        return (
          <div
            key={`row-${rowIndex}`}
            style={{ paddingBottom: gap, boxSizing: "border-box" }}
          >
            {renderFullWidthItem?.(rowData[0]!, rowIndex)}
          </div>
        );
      }

      // slots vazios no último row real preenchidos com skeleton quando carregando mais
      const isLastDataRow = rowIndex === rows.length - 1;
      const fillerCount =
        isLastDataRow && isSkeletonLoading && rowData.length < columns
          ? columns - rowData.length
          : 0;

      return (
        <div
          key={`row-${rowIndex}`}
          style={{
            display: "flex",
            gap,
            paddingBottom: gap,
            boxSizing: "border-box",
          }}
        >
          {rowData.map((item, colIndex) => (
            // rowHeight é piso: a linha cresce com o card mais alto e o
            // measureElement do virtualizer corrige as posições. O grid de 1
            // célula faz o card (height: 100%) preencher a altura esticada.
            <div
              key={rowIndex * columns + colIndex}
              style={{
                width: itemWidth,
                minHeight: rowHeight,
                flexShrink: 0,
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr)",
              }}
            >
              {renderCard(item, rowIndex * columns + colIndex)}
            </div>
          ))}
          {Array.from({ length: fillerCount }).map((_, i) => (
            <div
              key={`filler-${i}`}
              style={{ width: itemWidth, height: rowHeight, flexShrink: 0 }}
            >
              {resolvedSkeletonCard ? (
                typeof resolvedSkeletonCard === "function" ? (
                  resolvedSkeletonCard(rowData.length + i)
                ) : (
                  resolvedSkeletonCard
                )
              ) : (
                <div
                  style={{
                    height: rowHeight,
                    background: "#f0f0f0",
                    borderRadius: 4,
                  }}
                />
              )}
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
      isFullWidthItem,
      renderFullWidthItem,
      isSkeletonLoading,
      paginatedSkeletonRows,
      resolvedSkeletonCard,
      attachSentinel,
    ],
  );

  const explicitEmpty =
    typeof isEmpty === "boolean" ? isEmpty : items.length === 0;
  const shouldShowInitial = initialLoading || localInitialVisible;

  if (shouldShowInitial) {
    return (
      <div
        ref={containerRef}
        className={className}
        style={{
          ...(typeof height === "number" ? { height, overflow: "auto" } : {}),
          ...(containerStyle ?? {}),
        }}
      >
        {/* prioridade: override manual > skeleton interno sincronizado > fallback texto */}
        {initialLoadingComponent ??
          (skeletonItem ? renderSkeletonGrid() : <div>Carregando...</div>)}
      </div>
    );
  }

  if (explicitEmpty) {
    return (
      <div
        ref={containerRef}
        className={clsx(styles.emptyWrapper, className)}
        style={containerStyle}
      >
        {emptyComponent ?? (
          <div className={styles.defaultEmpty}>
            <div className={styles.emptyIcon} />
            <p>Nenhum item encontrado.</p>
          </div>
        )}
      </div>
    );
  }

  // path não-virtualizado: DOM flow natural, sem container de altura fixa
  if (!shouldVirtualize) {
    return (
      <div
        ref={containerRef}
        className={className}
        style={{ ...(containerStyle ?? {}) }}
      >
        {rows.map((_, rowIndex) => (
          <React.Fragment key={`frag-${rowIndex}`}>
            {renderRow(rowIndex)}
          </React.Fragment>
        ))}
        {hasMore &&
          isSkeletonLoading &&
          Array.from({ length: footerRows }).map((_, i) => (
            <React.Fragment key={`skeleton-frag-${i}`}>
              {renderRow(rows.length + i)}
            </React.Fragment>
          ))}
        {hasMore && !isSkeletonLoading && renderFooter("-static")}
      </div>
    );
  }

  // path virtualizado: measureElement corrige posições quando rowHeight não bate com altura real
  // modo "window": sem height/overflow próprios — o scroll é o da página,
  // igual ao VirtualizedList quando `height` não é passado.
  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        ...(scrollMode === "container" ? { height, overflow: "auto" } : {}),
        ...(containerStyle ?? {}),
      }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const isBeyondData = virtualRow.index >= rows.length;
          return (
            <div
              key={virtualRow.key}
              data-index={virtualRow.index}
              ref={(el) => {
                if (el) virtualizer.measureElement(el);
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start - effectiveScrollMargin}px)`,
              }}
            >
              {isBeyondData && !isSkeletonLoading
                ? renderFooter("-virtual")
                : renderRow(virtualRow.index)}
            </div>
          );
        })}
        {/* sentinel de fallback para o container virtualizado */}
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
