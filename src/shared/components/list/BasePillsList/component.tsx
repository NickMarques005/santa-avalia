import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./BasePillsList.module.scss";
import SkeletonCardList from "../../skeleton/list/SkeletonCardList";
import SecondaryButton from "../../toggle/button/SecondaryButton";
import { BasePillsListProps } from "./types";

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
  initialLoading = false,
  initialLoadingComponent,
  paginatedLoading = false,
  paginatedSkeletonCount = 3,
  paginatedSkeletonItem,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  manualLoadComponent,
  // styles
  listClassName,
  containerClassName,
}: BasePillsListProps<T>) {
  const visibleItems = useMemo(() => {
    if (maxVisible && items.length > maxVisible) return items.slice(0, maxVisible);
    return items;
  }, [items, maxVisible]);

  // initial loading (when items empty and initialLoading)
  if (initialLoading) {
    return (
      <div className={clsx(styles.listWrapper, containerClassName)}>
        {initialLoadingComponent ?? <SkeletonCardList items={Math.max(1, paginatedSkeletonCount)} />}
      </div>
    );
  }

  const isListEmpty = isEmpty ?? items.length === 0;

  const handleManualLoadClick = () => {
    if (typeof loadMore === "function") loadMore();
  };

  return (
    <div className={clsx(styles.listWrapper, containerClassName)}>
      {isListEmpty ? (
        emptyComponent ?? <div className={styles.empty}>Nenhum item encontrado.</div>
      ) : (
        <>
          <div className={clsx(styles.list, listClassName)}>
            {visibleItems.map((item, index) =>
              renderPill({
                item,
                index,
                selected: !!selectedIds[item.id],
                disabled: !!disabledIds[item.id],
                toggleSelect: () => onToggleSelect?.(item.id),
                selectionMode,
              })
            )}

            {/* paginated loading - skeletons or component */}
            { (paginatedLoading || isLoadingMore) &&
              (paginatedSkeletonItem
                ? Array.from({ length: paginatedSkeletonCount }).map((_, i) =>
                    typeof paginatedSkeletonItem === "function"
                      ? paginatedSkeletonItem(i)
                      : paginatedSkeletonItem
                  )
                : Array.from({ length: paginatedSkeletonCount }).map((_, i) => <SkeletonCardList key={`skeleton-${i}`} />)
              )
            }
          </div>

          {/* manual load sentinel/button */}
          {hasMore && !paginatedLoading && !isLoadingMore && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}>
              {typeof manualLoadComponent === "function"
                ? manualLoadComponent(handleManualLoadClick, !!isLoadingMore)
                : manualLoadComponent ?? (
                  <SecondaryButton text="Carregar mais" variant="filledBlack" onClick={handleManualLoadClick} width="220px" />
                )}
            </div>
          )}
        </>
      )}
      {maxVisible && items.length > maxVisible && (
        <div className={styles.moreInfo}>+{items.length - maxVisible}</div>
      )}
    </div>
  );
}

const BasePillsListMemoized = React.memo(BasePillsListInner) as <T extends { id: string }>(
  props: BasePillsListProps<T>
) => React.JSX.Element;

export default BasePillsListMemoized;