import { useRef, useState } from "react";
import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useFloatingPosition } from "@/shared/hooks/ui/useFloatingPosition";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import styles from "./SearchContentBalloon.module.scss";
import { SearchContentBalloonProps } from "./types";

function SearchContentBalloon<T>({
  triggerButton,
  items = [],
  loading = false,
  isEmpty = false,
  height = 400,
  width = 480,
  itemHeight = 96,
  virtualize = true,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  renderItem,
  renderEmptyState,
  renderLoadingState,
  renderPaginatedSkeleton,
  placement = "bottom-start",
  offsetDistance = 8,
  variant = "light",
  className,
  balloonClassName,
  ariaLabel = "Resultados da busca",
  onOpenChange,
  overscan = 2,
  threshold = 1,
  autoLoadLimit = 2,
  loadMoreDebounceMs = 1000,
  loadMoreThrottleMs = 850,
}: SearchContentBalloonProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const balloonRef = useRef<HTMLDivElement>(null);

  const { x, y, strategy, refs } = useFloatingPosition({
    triggerRef,
    placement,
    offsetDistance,
    autoPosition: true,
  });

  useClickOutsideComponent({
    componentRef: balloonRef,
    triggerRef,
    onClickOutside: () => {
      setIsOpen(false);
      onOpenChange?.(false);
    },
  });

  const handleToggle = () => {
    setIsOpen((prev) => {
      const newState = !prev;
      onOpenChange?.(newState);
      return newState;
    });
  };

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      onOpenChange?.(true);
    }
  };

  return (
    <div className={clsx(styles.container, className)}>
      <div
        ref={triggerRef}
        onClick={handleOpen}
        onFocus={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={ariaLabel}
      >
        {triggerButton}
      </div>

      {ReactDOM.createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={(node) => {
                balloonRef.current = node;
                refs.setFloating(node);
              }}
              className={clsx(
                styles.balloon,
                styles[`balloon_${variant}`],
                balloonClassName
              )}
              style={{
                position: strategy,
                top: y ?? 0,
                left: x ?? 0,
                width,
                maxWidth: "calc(100vw - 24px)",
                maxHeight: "calc(100vh - 24px)",
              }}
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              role="dialog"
              aria-label={ariaLabel}
            >
              <div className={styles.content}>
                {!virtualize ? (
                  <div className={styles.nonVirtualizedList}>
                    {loading && items.length === 0 && renderLoadingState ? (
                      renderLoadingState()
                    ) : isEmpty || items.length === 0 ? (
                      renderEmptyState?.()
                    ) : (
                      <div>{items.map(renderItem)}</div>
                    )}
                  </div>
                ) : (
                  <VirtualizedList
                    items={items}
                    height={height}
                    itemHeight={itemHeight}
                    renderItem={renderItem}
                    onLoadMore={loadMore}
                    hasMore={hasMore}
                    isLoadingMore={isLoadingMore}
                    initialLoading={loading && items.length === 0}
                    reloadLoading={loading && items.length > 0}
                    initialLoadingComponent={renderLoadingState?.()}
                    paginatedLoadingMode="skeleton"
                    paginatedSkeletonCount={1}
                    paginatedSkeletonItem={renderPaginatedSkeleton}
                    overscan={overscan}
                    threshold={threshold}
                    autoLoadLimit={autoLoadLimit}
                    loadMoreDebounceMs={loadMoreDebounceMs}
                    loadMoreThrottleMs={loadMoreThrottleMs}
                    isEmpty={isEmpty || items.length === 0}
                    emptyComponent={renderEmptyState?.()}
                  />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

export default SearchContentBalloon;