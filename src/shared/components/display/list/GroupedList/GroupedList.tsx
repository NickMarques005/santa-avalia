import { useEffect, useRef } from "react";
import clsx from "clsx";
import styles from "./GroupedList.module.scss";
import type { GroupedListProps } from "./types";

export default function GroupedList<T>({
  groups,
  renderItem,
  leftSidebarRenderer,
  leftSidebarWidth = 32,
  gap = 8,
  groupGap = 24,
  stickyGroupLabel = true,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore,
  loadMoreRootMargin = "200px",
  paginatedLoadingComponent,
  initialLoading = false,
  initialLoadingComponent,
  isEmpty,
  emptyComponent,
  className,
  groupLabelClassName,
  itemClassName,
}: GroupedListProps<T>) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore || !onLoadMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) onLoadMore();
      },
      { rootMargin: loadMoreRootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore, loadMoreRootMargin]);

  if (initialLoading) {
    return <div className={clsx(styles.wrapper, className)}>{initialLoadingComponent}</div>;
  }

  const isListEmpty = isEmpty ?? groups.every((g) => g.items.length === 0);
  if (isListEmpty) {
    return <div className={clsx(styles.wrapper, className)}>{emptyComponent}</div>;
  }

  return (
    <div
      className={clsx(styles.wrapper, className)}
      style={{
        ["--group-gap" as string]: `${groupGap}px`,
        ["--item-gap" as string]: `${gap}px`,
      }}
    >
      {groups.map((group) => (
        <div key={group.key} className={styles.group}>
          <div
            className={clsx(styles.groupLabel, groupLabelClassName, {
              [styles.sticky]: stickyGroupLabel,
            })}
          >
            {group.label}
          </div>

          <div className={styles.groupBody}>
            {group.items.map((item, index) => {
              const isLastInGroup = index === group.items.length - 1;

              if (!leftSidebarRenderer) {
                return (
                  <div key={index} className={clsx(styles.row, itemClassName)}>
                    {renderItem(item, index)}
                  </div>
                );
              }

              return (
                <div key={index} className={clsx(styles.sidebarRow, itemClassName)}>
                  <div
                    className={clsx(styles.sidebarCol, isLastInGroup && styles.sidebarColLast)}
                    style={{ width: leftSidebarWidth }}
                  >
                    {leftSidebarRenderer(item, index, isLastInGroup)}
                  </div>
                  <div className={styles.sidebarContent}>{renderItem(item, index)}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {hasMore && (
        <div ref={sentinelRef} className={styles.loadMoreSentinel}>
          {isLoadingMore &&
            (paginatedLoadingComponent ?? (
              <span className={styles.loadingText}>Carregando mais...</span>
            ))}
        </div>
      )}
    </div>
  );
}