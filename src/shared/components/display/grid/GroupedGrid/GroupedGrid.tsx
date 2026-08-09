import { useEffect, useRef } from "react";
import clsx from "clsx";
import styles from "./GroupedGrid.module.scss";
import type { GroupedGridProps } from "./types";

export default function GroupedGrid<T>({
  groups,
  renderCard,
  minCardWidth = 260,
  gap = 16,
  groupGap = 28,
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
  cardClassName,
}: GroupedGridProps<T>) {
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

  const isGridEmpty = isEmpty ?? groups.every((g) => g.items.length === 0);
  if (isGridEmpty) {
    return <div className={clsx(styles.wrapper, className)}>{emptyComponent}</div>;
  }

  return (
    <div className={clsx(styles.wrapper, className)} style={{ ["--group-gap" as string]: `${groupGap}px` }}>
      {groups.map((group) => (
        <div key={group.key} className={styles.group}>
          <div
            className={clsx(styles.groupLabel, groupLabelClassName, {
              [styles.sticky]: stickyGroupLabel,
            })}
          >
            {group.label}
          </div>

          <div
            className={styles.grid}
            style={{
              gridTemplateColumns: `repeat(auto-fill, minmax(${minCardWidth}px, 1fr))`,
              gap,
            }}
          >
            {group.items.map((item, index) => (
              <div key={index} className={clsx(styles.cardWrapper, cardClassName)}>
                {renderCard(item, index)}
              </div>
            ))}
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