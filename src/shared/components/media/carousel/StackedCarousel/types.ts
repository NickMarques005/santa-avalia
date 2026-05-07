import React from "react";

export interface StackedCarouselProps<T> {
  items: T[];
  renderCard: (item: T, index: number, isActive: boolean) => React.ReactNode;
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  cardWidth?: number;
  gap?: number;
  maxVisible?: number;
  className?: string;
}