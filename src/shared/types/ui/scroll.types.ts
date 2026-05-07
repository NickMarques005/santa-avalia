export interface CustomScrollOptions {
  behavior?: ScrollBehavior; // auto | instant | smooth
  block?: ScrollLogicalPosition; // start | center | end | nearest
  offset?: number;
}

export interface UseScrollToElementOptions extends CustomScrollOptions {
  delay?: number;
  onlyIfNotVisible?: boolean;
  scrollContainerDataAttribute?: string | undefined;
  visibilityMargin?: number;
  onScrollComplete?: () => void;
  minVisiblePercentage?: number;
}

export interface ViewportCheckOptions {
  margin?: number;
  container?: HTMLElement;
}