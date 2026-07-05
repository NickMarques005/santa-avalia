import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./BasePillsList.module.scss";
import type { BasePillsListProps } from "./types";
import SkeletonPillList from "@/shared/components/feedback/skeleton/list/SkeletonPillList";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";

function BasePillsListInner<T extends { id: string }>({
  items = [],
  renderPill,
  selectedIds = {},
  onToggleSelect,
  disabledIds = {},
  selectionMode = false,
  maxVisible,
  emptyComponent,
  isEmpty,
  emptyWrapperClassName,
  initialLoading = false,
  initialLoadingComponent,
  reloadLoading = false,
  paginatedSkeletonCount = 6,
  paginatedSkeletonItem,
  skeletonClassName,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  manualLoadComponent,
  autoLoadLimit = Infinity,
  loadMoreDebounceMs = 800,
  usePagination = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  paginationSize = "md",
  paginationMaxVisiblePages = 8,
  paginationShowFirstLast = true,
  gap = 12,
  containerClassName,
  listClassName,
}: BasePillsListProps<T>) {
  const lastCallRef = useRef<number>(0);
  const autoLoadCountRef = useRef<number>(0);
  const prevItemsLengthRef = useRef<number>(items.length);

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

  const showSkeletons = isLoadingMore || reloadLoading || localPaginatedVisible;

  const manualSentinelActive =
    !usePagination &&
    hasMore &&
    !showSkeletons &&
    autoLoadCountRef.current >= autoLoadLimit;

  const visibleItems = useMemo(() => {
    if (maxVisible && items.length > maxVisible)
      return items.slice(0, maxVisible);
    return items;
  }, [items, maxVisible]);

  const isListEmpty = isEmpty ?? items.length === 0;

  const handleManualLoadClick = () => triggerLoadMore("manual");

  const skeletonNodes = useMemo(() => {
    if (!showSkeletons) return null;
    return Array.from({ length: paginatedSkeletonCount }).map((_, i) => {
      if (paginatedSkeletonItem) {
        const content =
          typeof paginatedSkeletonItem === "function"
            ? paginatedSkeletonItem(i)
            : paginatedSkeletonItem;
        return <React.Fragment key={`skeleton-${i}`}>{content}</React.Fragment>;
      }
      // Fallback do sistema — sem shimmer inline, sem CSS próprio na lista
      return (
        <SkeletonPillList
          key={`skeleton-${i}`}
          count={1}
          gap={0}
          className={skeletonClassName}
        />
      );
    });
  }, [
    showSkeletons,
    paginatedSkeletonCount,
    paginatedSkeletonItem,
    skeletonClassName,
  ]);

  const rootVars = { "--pills-gap": `${gap}px` } as React.CSSProperties;

  // Early return de loading inicial — após todos os hooks
  if (initialLoading || localInitialVisible) {
    return (
      <div
        className={clsx(styles.listWrapper, containerClassName)}
        style={rootVars}
      >
        {initialLoadingComponent ?? (
          <SkeletonPillList count={paginatedSkeletonCount} gap={gap} />
        )}
      </div>
    );
  }

  return (
    <div
      className={clsx(styles.listWrapper, containerClassName)}
      style={rootVars}
    >
      {isListEmpty && !showSkeletons ? (
        <div className={clsx(styles.emptyWrapper, emptyWrapperClassName)}>
          {emptyComponent ?? (
            <div className={styles.empty}>Nenhum item encontrado.</div>
          )}
        </div>
      ) : (
        <>
          <div className={clsx(styles.list, listClassName)}>
            {visibleItems.map((item, index) => (
              <React.Fragment key={item.id}>
                {renderPill({
                  item,
                  index,
                  selected: !!selectedIds[item.id],
                  disabled: !!disabledIds[item.id],
                  toggleSelect: () => onToggleSelect?.(item.id),
                  selectionMode,
                })}
              </React.Fragment>
            ))}
            {skeletonNodes}
          </div>

          {manualSentinelActive && (
            <div className={styles.manualLoadWrapper}>
              {typeof manualLoadComponent === "function"
                ? manualLoadComponent(handleManualLoadClick, !!isLoadingMore)
                : (manualLoadComponent ?? (
                    <Button
                      scheme="neutral"
                      onClick={handleManualLoadClick}
                      width="220px"
                    >
                      Carregar mais
                    </Button>
                  ))}
            </div>
          )}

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

      {maxVisible && items.length > maxVisible && (
        <div className={styles.moreInfo}>+{items.length - maxVisible}</div>
      )}
    </div>
  );
}

const BasePillsList = React.memo(BasePillsListInner) as <
  T extends { id: string },
>(
  props: BasePillsListProps<T>,
) => React.JSX.Element;

export default BasePillsList;
