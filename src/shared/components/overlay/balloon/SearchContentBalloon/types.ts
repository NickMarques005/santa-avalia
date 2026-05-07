import { Placement } from "@floating-ui/react";
import { ReactNode } from "react";

export interface SearchContentBalloonProps<T> {
  // Trigger/Input
  triggerButton: ReactNode;

  // Data & State
  items: T[];
  loading?: boolean;
  isEmpty?: boolean;

  // Virtualization
  height?: number;
  width?: number;
  itemHeight?: number;
  virtualize?: boolean;

  // Pagination
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;

  // Render functions
  renderItem: (item: T) => ReactNode;
  renderEmptyState?: () => ReactNode;
  renderLoadingState?: () => ReactNode;
  renderPaginatedSkeleton?: (index: number) => ReactNode;

  // Positioning
  placement?: Placement;
  offsetDistance?: number;

  // Styling
  variant?: "light" | "dark";
  className?: string;
  balloonClassName?: string;

  // Accessibility
  ariaLabel?: string;

  // Callbacks
  onOpenChange?: (isOpen: boolean) => void;

  // Virtualized list props
  overscan?: number;
  threshold?: number;
  autoLoadLimit?: number;
  loadMoreDebounceMs?: number;
  loadMoreThrottleMs?: number;
}
