import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./BaseGrid.module.scss";
import SkeletonCardGrid from "../../../feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonBox from "../../../feedback/skeleton/box/SkeletonBox";
import type { BaseGridProps } from "./types";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";

const BaseGrid = <T extends object>({
  items,
  renderCard,
  reloadLoading = false,
  initialLoading = false,
  initialLoadingComponent,
  paginatedLoadingComponent,
  paginatedSkeletonCount,
  paginatedSkeletonItem,
  skeletonCard,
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
  maxColumns = 4,
  // Pagination props
  usePagination = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  paginationSize = "md",
  paginationMaxVisiblePages = 8,
  paginationShowFirstLast = true,
}: BaseGridProps<T>) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  const [localInitialVisible, setLocalInitialVisible] = useState(false);
  const [localPaginatedVisible, setLocalPaginatedVisible] = useState(false);

  // Mede o height real do primeiro card renderizado (via ResizeObserver) e
  // mantém em cache: skeletons (initial/reload/loadMore) usam esse valor
  // pra bater com o height de qualquer card que o BaseGrid estiver
  // renderizando, em vez de um height fixo arbitrário. O ref sobrevive a
  // `items` esvaziando (ex.: troca de filtro), então o cache continua
  // valendo pro próximo skeleton mesmo sem card na tela naquele instante.
  const [firstCardEl, setFirstCardEl] = useState<HTMLDivElement | null>(null);
  const cardHeightRef = useRef<number | undefined>(undefined);
  const [skeletonCardHeight, setSkeletonCardHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (!firstCardEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => {
      const h = entry.contentRect.height;
      if (h > 0 && Math.round(h) !== cardHeightRef.current) {
        cardHeightRef.current = Math.round(h);
        setSkeletonCardHeight(cardHeightRef.current);
      }
    });
    ro.observe(firstCardEl);
    return () => ro.disconnect();
  }, [firstCardEl]);
  const initialTimerRef = useRef<number | null>(null);
  const paginatedTimerRef = useRef<number | null>(null);
  const initialStartRef = useRef<number | null>(null);
  const paginatedStartRef = useRef<number | null>(null);

  const [columns, setColumns] = useState<number>(() => {
    if (typeof window === "undefined") return 1;
    const w =
      typeof document !== "undefined" && document.documentElement
        ? document.documentElement.clientWidth
        : window.innerWidth;
    const available = Math.max(0, w - gap);
    const itemWidthWithGap = Math.max(1, minCardWidth) + gap;
    const calcCols = Math.max(1, Math.floor(available / itemWidthWithGap));
    return Math.max(1, Math.min(calcCols, maxColumns));
  });

  useEffect(() => {
    const updateColumns = () => {
      const width =
        wrapperRef.current?.clientWidth ??
        (typeof window !== "undefined" ? window.innerWidth : 0);
      const available = Math.max(0, width - gap);
      const itemWidthWithGap = Math.max(1, minCardWidth) + gap;
      const cols = Math.max(1, Math.floor(available / itemWidthWithGap));
      setColumns(Math.max(1, Math.min(cols, maxColumns)));
    };

    updateColumns();
    if (!wrapperRef.current || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateColumns);
      return () => window.removeEventListener("resize", updateColumns);
    }

    const ro = new ResizeObserver(() => updateColumns());
    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [minCardWidth, gap, maxColumns]);

  useEffect(() => {
    if (items.length < prevItemsLengthRef.current) autoLoadCountRef.current = 0;
    prevItemsLengthRef.current = items.length;
  }, [items.length]);

  const triggerLoadMore = (reason?: "manual" | "auto") => {
    if (!loadMore || !hasMore || isLoadingMore) return false;
    const now = Date.now();
    if (now - lastCallRef.current < loadMoreDebounceMs) return false;
    lastCallRef.current = now;
    if (reason === "auto") autoLoadCountRef.current += 1;
    loadMore();
    return true;
  };

  useEffect(() => {
    if (initialLoading) {
      initialStartRef.current = Date.now();
      setLocalInitialVisible(true);
    } else if (initialStartRef.current) {
      const elapsed = Date.now() - initialStartRef.current;
      const remain = Math.max(0, loadMoreDebounceMs - elapsed);
      if (remain <= 0) setLocalInitialVisible(false);
      else
        initialTimerRef.current = window.setTimeout(
          () => setLocalInitialVisible(false),
          remain
        );
    }
    return () => {
      if (initialTimerRef.current) clearTimeout(initialTimerRef.current);
    };
  }, [initialLoading, loadMoreDebounceMs]);

  useEffect(() => {
    if (isLoadingMore || reloadLoading) {
      paginatedStartRef.current = Date.now();
      setLocalPaginatedVisible(true);
    } else if (paginatedStartRef.current) {
      const elapsed = Date.now() - paginatedStartRef.current;
      const remain = Math.max(0, loadMoreDebounceMs - elapsed);
      if (remain <= 0) setLocalPaginatedVisible(false);
      else
        paginatedTimerRef.current = window.setTimeout(
          () => setLocalPaginatedVisible(false),
          remain
        );
    }
    return () => {
      if (paginatedTimerRef.current) clearTimeout(paginatedTimerRef.current);
    };
  }, [isLoadingMore, reloadLoading, loadMoreDebounceMs]);

  // A grade real só é limitada a `maxColumns` quando `maxCardWidth` está
  // definido (é ele que trava `containerMaxWidth`) — sem isso o CSS
  // `auto-fill` deixa a grade crescer livremente. Os skeletons espelham
  // esse mesmo limite condicional pra não ficarem mais estreitos que a
  // grade real em telas largas.
  const skeletonMaxColumns = maxCardWidth ? maxColumns : undefined;

  const showLoaderItem = isLoadingMore || reloadLoading || localPaginatedVisible;
  const manualSentinelActive =
    !usePagination &&
    hasMore &&
    !showLoaderItem &&
    autoLoadCountRef.current >= autoLoadLimit;

  type RowItem =
    | T
    | { __isLoader: true }
    | { __isSkeleton: true; __skeletonId: number }
    | { __isManualLoad: true };

  const itemsWithLoaders: RowItem[] = useMemo(() => {
    if (usePagination) return items;

    if (showLoaderItem) {
      const skeletonCount =
        typeof paginatedSkeletonCount === "number"
          ? paginatedSkeletonCount
          : Math.max(1, columns * Math.max(1, paginatedSkeletonRows));
      const skeletonItems: RowItem[] = Array.from({ length: skeletonCount }).map(
        (_, i) => ({ __isSkeleton: true, __skeletonId: i })
      );
      const loaderItem: RowItem = { __isLoader: true };
      return [
        ...items,
        ...(paginatedLoadingComponent ? [loaderItem] : skeletonItems),
      ];
    }
    if (manualSentinelActive) return [...items, { __isManualLoad: true }];
    return items;
  }, [
    items,
    showLoaderItem,
    paginatedSkeletonCount,
    paginatedSkeletonRows,
    paginatedLoadingComponent,
    columns,
    manualSentinelActive,
    usePagination,
  ]);

  const handleManualLoadClick = () => triggerLoadMore("manual");

  const renderItem = (item: RowItem, index: number) => {
    if ("__isLoader" in item) {
      return (
        <div key={`loader-${index}`} className={styles.loaderWrapper}>
          {paginatedLoadingComponent ?? (
            <SkeletonCardGrid
              cardMinWidth={minCardWidth}
              gridGap={gap}
              maxColumns={skeletonMaxColumns}
              cardHeight={skeletonCardHeight ? `${skeletonCardHeight}px` : undefined}
              SkeletonRenderer={skeletonCard}
            />
          )}
        </div>
      );
    }
    if ("__isSkeleton" in item) {
      const skeletonItem = paginatedSkeletonItem ?? skeletonCard;
      const skeletonContent = skeletonItem
        ? typeof skeletonItem === "function"
          ? skeletonItem(item.__skeletonId)
          : skeletonItem
        : (
            <SkeletonBox
              height={skeletonCardHeight ? `${skeletonCardHeight}px` : "180px"}
              width="100%"
              radius="10px"
              animationDelay={`${item.__skeletonId * 0.05}s`}
            />
          );

      return (
        <div
          key={`skeleton-${item.__skeletonId}`}
          className={clsx(styles.cardWrapper, cardClassName)}
        >
          {skeletonContent}
        </div>
      );
    }
    if ("__isManualLoad" in item) {
      const inner =
        typeof manualLoadComponent === "function"
          ? manualLoadComponent(handleManualLoadClick, !!isLoadingMore)
          : manualLoadComponent ?? (
              <Button scheme="neutral" onClick={handleManualLoadClick} width="220px">Carregar mais</Button>
            );
      return (
        <div key={`manual-load-${index}`} className={styles.manualLoadWrapper}>
          {inner}
        </div>
      );
    }

    const actualItem = item as T;
    let wrapperStyle: React.CSSProperties | undefined = undefined;
    if (typeof cardStyle === "function") {
      wrapperStyle = cardStyle(actualItem, index);
    } else if (typeof cardStyle === "object" && cardStyle) {
      wrapperStyle = { ...cardStyle };
    }
    if (cardAspectRatio && (!wrapperStyle || wrapperStyle.aspectRatio == null)) {
      wrapperStyle = { ...(wrapperStyle ?? {}), aspectRatio: cardAspectRatio };
    }

    return (
      <div
        key={index}
        ref={index === 0 ? setFirstCardEl : undefined}
        className={clsx(styles.cardWrapper, cardClassName)}
        style={wrapperStyle}
      >
        {renderCard(actualItem, index)}
      </div>
    );
  };

  if (initialLoading || localInitialVisible) {
    return (
      <div ref={wrapperRef} className={clsx(styles.gridContainer, wrapperClassName)}>
        {initialLoadingComponent ?? (
          <SkeletonCardGrid
            items={Math.max(columns * 2, 4)}
            cardMinWidth={minCardWidth}
            gridGap={gap}
            maxColumns={skeletonMaxColumns}
            cardHeight={skeletonCardHeight ? `${skeletonCardHeight}px` : undefined}
            SkeletonRenderer={skeletonCard}
          />
        )}
      </div>
    );
  }

  const isGridEmpty = isEmpty ?? (!initialLoading && items.length === 0);

  const gridTemplateColumns = `repeat(auto-fill, minmax(${minCardWidth}px, 1fr))`;

  const containerMaxWidth = maxCardWidth
    ? `calc(${maxCardWidth}px * ${maxColumns} + ${gap}px * ${Math.max(0, maxColumns - 1)})`
    : "100%";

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
        <>
          <div
            className={clsx(styles.grid, className)}
            style={{
              gridTemplateColumns,
              gap,
              maxWidth: containerMaxWidth,
              width: "100%",
              margin: "0 auto",
            }}
          >
            {itemsWithLoaders.map(renderItem)}
          </div>

          {usePagination && onPageChange && totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
              maxVisiblePages={paginationMaxVisiblePages}
              showFirstLast={paginationShowFirstLast}
              disabled={isLoadingMore || reloadLoading}
              size={paginationSize}
            />
          )}
        </>
      )}
    </div>
  );
};

export default BaseGrid;