import Button from "@/shared/components/controls/toggle/button/Button";
import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./BaseList.module.scss";
import SkeletonBox from "../../../feedback/skeleton/box/SkeletonBox";
import { useSkeletonItemHeight } from "@/shared/hooks/ui/useSkeletonItemHeight";
import { BaseListProps } from "./types";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";

const BaseList = <T extends object>({
  items,
  renderItem,
  reloadLoading = false,
  initialLoading = false,
  initialLoadingComponent,
  paginatedLoadingComponent,
  paginatedSkeletonCount,
  paginatedSkeletonItem,
  skeletonItem,
  skeletonCardHeight,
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
  usePagination = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  paginationSize = "md",
  paginationMaxVisiblePages = 8,
  paginationShowFirstLast = true,
  paginationVariant = "primary",
  leftSidebarRenderer,
  leftSidebarWidth = 24,
  scrollable = false,
}: BaseListProps<T>) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

  // Skeletons moram nesta mesma lista e travam na altura medida do item real.
  const skeletonShape = skeletonItem ?? paginatedSkeletonItem;
  const { height: skeletonHeight, measureRef } = useSkeletonItemHeight(skeletonShape);

  const [localInitialVisible, setLocalInitialVisible] = useState(false);
  const [localPaginatedVisible, setLocalPaginatedVisible] = useState(false);
  const initialTimerRef = useRef<number | null>(null);
  const paginatedTimerRef = useRef<number | null>(null);
  const initialStartRef = useRef<number | null>(null);
  const paginatedStartRef = useRef<number | null>(null);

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
          remain,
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
          remain,
        );
    }
    return () => {
      if (paginatedTimerRef.current) clearTimeout(paginatedTimerRef.current);
    };
  }, [isLoadingMore, reloadLoading, loadMoreDebounceMs]);

  const showLoaderItem =
    isLoadingMore || reloadLoading || localPaginatedVisible;
  const manualSentinelActive =
    !usePagination &&
    hasMore &&
    !showLoaderItem &&
    autoLoadCountRef.current >= autoLoadLimit;

  type ListItem =
    | T
    | { __isLoader: true }
    | { __isSkeleton: true; __skeletonId: number }
    | { __isManualLoad: true };

  const itemsWithLoaders: ListItem[] = useMemo(() => {
    if (usePagination) return items;
    if (showLoaderItem) {
      const skeletonCount = paginatedSkeletonCount ?? 3;
      const skeletonItems: ListItem[] = Array.from({
        length: skeletonCount,
      }).map((_, i) => ({
        __isSkeleton: true,
        __skeletonId: i,
      }));
      const loaderItem: ListItem = { __isLoader: true };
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
    paginatedLoadingComponent,
    manualSentinelActive,
    usePagination,
  ]);

  const handleManualLoadClick = () => triggerLoadMore("manual");

  const hasSidebar = !!leftSidebarRenderer;

  const renderListItem = (item: ListItem, index: number) => {
    if ("__isLoader" in item) {
      return (
        <div key="loader" className={styles.loaderWrapper}>
          {paginatedLoadingComponent}
        </div>
      );
    }
    if ("__isSkeleton" in item) {
      const skeletonContent = skeletonShape ? (
        typeof skeletonShape === "function" ? (
          skeletonShape(item.__skeletonId)
        ) : (
          skeletonShape
        )
      ) : (
        <SkeletonBox
          height={skeletonHeight ? "100%" : (skeletonCardHeight ?? "80px")}
          width="100%"
          animationDelay={`${item.__skeletonId * 0.05}s`}
        />
      );
      return (
        <div
          key={`skeleton-${item.__skeletonId}`}
          className={clsx(styles.cardWrapper, cardClassName)}
          style={{ ...cardStyle, height: skeletonHeight }}
        >
          {skeletonContent}
        </div>
      );
    }
    if ("__isManualLoad" in item) {
      const inner =
        typeof manualLoadComponent === "function"
          ? manualLoadComponent(handleManualLoadClick, !!isLoadingMore)
          : (manualLoadComponent ?? (
              <Button
                scheme="neutral"
                onClick={handleManualLoadClick}
                width="220px"
              >
                Carregar mais
              </Button>
            ));
      return (
        <div key="manual-load" className={styles.manualLoadWrapper}>
          {inner}
        </div>
      );
    }

    const isLast = index === itemsWithLoaders.length - 1;

    if (hasSidebar) {
      return (
        <div
          key={index}
          ref={index === 0 ? measureRef : undefined}
          className={clsx(styles.sidebarRow, cardClassName)}
          style={{
            ["--sidebar-width" as string]: `${leftSidebarWidth}px`,
            ...cardStyle,
          }}
        >
          <div
            className={clsx(styles.sidebarCol, isLast && styles.sidebarColLast)}
          >
            {leftSidebarRenderer!(item as T, index)}
          </div>
          <div className={styles.sidebarContent}>
            {renderItem(item as T, index)}
          </div>
        </div>
      );
    }

    return (
      <div
        key={index}
        ref={index === 0 ? measureRef : undefined}
        className={clsx(styles.cardWrapper, cardClassName)}
        style={cardStyle}
      >
        {renderItem(item as T, index)}
      </div>
    );
  };

  const containerClass = clsx(
    styles.listContainer,
    scrollable && styles.scrollable,
    containerClassName,
  );
  const containerStyle = {
    ["--card-aspect-ratio" as string]: cardAspectRatio,
    ["--card-max-width" as string]: cardMaxWidth ? `${cardMaxWidth}px` : "none",
    ["--list-gap" as string]: `${gap}px`,
  };

  if (initialLoading || localInitialVisible) {
    const skeletons: ListItem[] = Array.from({ length: paginatedSkeletonCount ?? 4 }, (_, i) => ({
      __isSkeleton: true,
      __skeletonId: i,
    }));
    return (
      <div ref={wrapperRef} className={containerClass} style={containerStyle}>
        {initialLoadingComponent ?? (
          <div className={clsx(styles.list, listClassName)}>{skeletons.map(renderListItem)}</div>
        )}
      </div>
    );
  }

  const isListEmpty = isEmpty ?? (!initialLoading && items.length === 0);

  return (
    <div ref={wrapperRef} className={containerClass} style={containerStyle}>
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
        <>
          <div className={clsx(styles.list, listClassName)}>
            {itemsWithLoaders.map(renderListItem)}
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
              variant={paginationVariant}
            />
          )}
        </>
      )}
    </div>
  );
};

export default BaseList;
