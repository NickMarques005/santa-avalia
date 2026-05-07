import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import styles from "./SnapCarousel.module.scss";
import { SnapCarouselProps } from "./types";

function SnapCarousel<T>({
  items,
  renderItem,
  itemWidth = 280,
  gap = 16,
  scrollStep = 2,
  showNavButtons = true,
  showEdgeFade = true,
  className,
}: SnapCarouselProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
  }, [updateScrollState, items]);

  const scrollBy = useCallback(
    (direction: "left" | "right") => {
      const el = trackRef.current;
      if (!el) return;
      const delta = (direction === "right" ? 1 : -1) * scrollStep * (itemWidth + gap);
      el.scrollBy({ left: delta, behavior: "smooth" });
    },
    [scrollStep, itemWidth, gap]
  );

  if (items.length === 0) return null;

  return (
    <div className={`${styles.root} ${className ?? ""}`}>

      {showNavButtons && (
        <motion.button
          className={`${styles.navBtn} ${styles.navBtnLeft}`}
          onClick={() => scrollBy("left")}
          style={{ translateY: "-50%" }}
          aria-label="Rolar para a esquerda"
          animate={{
            opacity: canScrollLeft ? 1 : 0,
            pointerEvents: canScrollLeft ? "auto" : "none",
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          <MdChevronLeft size={24} />
        </motion.button>
      )}

      <div
        ref={trackRef}
        className={styles.track}
        style={{ gap }}
        onScroll={updateScrollState}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className={styles.itemWrapper}
            style={{ flex: `0 0 ${itemWidth}px` }}
          >
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      {showNavButtons && (
        <motion.button
          className={`${styles.navBtn} ${styles.navBtnRight}`}
          onClick={() => scrollBy("right")}
          style={{ translateY: "-50%" }}
          aria-label="Rolar para a direita"
          animate={{
            opacity: canScrollRight ? 1 : 0,
            pointerEvents: canScrollRight ? "auto" : "none",
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          <MdChevronRight size={24} />
        </motion.button>
      )}
      {
        showEdgeFade &&
        <>
          <motion.div
            className={`${styles.edgeFade} ${styles.edgeFadeLeft}`}
            animate={{ opacity: canScrollLeft ? 1 : 0 }}
          />

          <motion.div
            className={`${styles.edgeFade} ${styles.edgeFadeRight}`}
            animate={{ opacity: canScrollRight ? 1 : 0 }}
          />
        </>
      }
    </div>
  );
}

export default SnapCarousel;