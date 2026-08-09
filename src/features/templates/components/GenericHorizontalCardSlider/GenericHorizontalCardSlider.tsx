import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import styles from "./GenericHorizontalCardSlider.module.scss";

interface GenericHorizontalCardSliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey: (item: T, index: number) => string;
  itemMinWidth?: number;
  gap?: number;
  trailingSlot?: React.ReactNode;
  className?: string;
}

function GenericHorizontalCardSlider<T>({
  items,
  renderItem,
  getKey,
  itemMinWidth = 220,
  gap = 16,
  trailingSlot,
  className,
}: GenericHorizontalCardSliderProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const scrollByAmount = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = (itemMinWidth + gap) * 2;
    el.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <div className={clsx(styles.wrap, className)}>
      <div ref={trackRef} className={styles.track} style={{ gap }}>
        {items.map((item, index) => (
          <div
            key={getKey(item, index)}
            className={styles.slide}
            style={{ minWidth: itemMinWidth, maxWidth: itemMinWidth }}
          >
            {renderItem(item, index)}
          </div>
        ))}

        {trailingSlot && (
          <div
            className={styles.slide}
            style={{ minWidth: itemMinWidth, maxWidth: itemMinWidth }}
          >
            {trailingSlot}
          </div>
        )}
      </div>

      <div className={styles.nav}>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => scrollByAmount("prev")}
          disabled={!canScrollPrev}
          aria-label="Anterior"
        >
          <LuChevronLeft size={16} />
        </button>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => scrollByAmount("next")}
          disabled={!canScrollNext}
          aria-label="Próximo"
        >
          <LuChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default GenericHorizontalCardSlider;
