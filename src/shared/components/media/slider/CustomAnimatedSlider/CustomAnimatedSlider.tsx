import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./CustomAnimatedSlider.module.scss";
import type { CustomAnimatedSliderProps } from "./types";
import { useSliderAnimation } from "./hooks/useSliderAnimation";
import { FiUsers } from "react-icons/fi";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

export default function CustomAnimatedSlider<T>({
  items,
  renderItem,
  loading = false,
  loadingComponent,
  loadThrottleMs = 500,
  emptyComponent,
  itemWidth = 240,
  gap = 16,
  showArrows = true,
  autoPlay = false,
  autoPlayInterval = 5000,
  className,
  theme = "dark",
}: CustomAnimatedSliderProps<T>) {
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const [trackWidth, setTrackWidth] = useState<number | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setTrackWidth(width);
    });
    ro.observe(wrapper);
    setTrackWidth(wrapper.clientWidth);

    return () => ro.disconnect();
  }, []);

  const effectiveItemWidth = trackWidth
    ? Math.min(itemWidth, trackWidth)
    : itemWidth;

  const {
    sliderRef,
    canScrollLeft,
    canScrollRight,
    isDragging,
    visibleIndices,
    scrollByDirection,
    handleItemClick,
    registerElement,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useSliderAnimation({
    itemWidth: effectiveItemWidth,
    gap,
    autoPlay,
    autoPlayInterval,
    loading,
    itemsLength: items.length,
    loadThrottleMs,
  });

  const themeClass = styles[`theme-${theme}`];

  if (loading) {
    return (
      <div
        ref={wrapperRef}
        className={clsx(styles.sliderWrapper, themeClass, className)}
      >
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
        >
          {loadingComponent || (
            <div className={styles.loadingState}>Carregando...</div>
          )}
        </motion.div>
      </div>
    );
  }
  if (items.length === 0) {
    return (
      <div
        ref={wrapperRef}
        className={clsx(styles.sliderWrapper, themeClass, className)}
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
        >
          {emptyComponent || (
            <div className={styles.emptyState}>
              <FiUsers size={32} color="#999" />
              <p>Nenhum colaborador recente</p>
            </div>
          )}
        </motion.div>
      </div>
    );
  }
  const maskClass =
    canScrollLeft && canScrollRight
      ? styles.maskedBoth
      : canScrollLeft
        ? styles.maskedLeft
        : canScrollRight
          ? styles.maskedRight
          : "";
  return (
    <div
      ref={wrapperRef}
      className={clsx(styles.sliderWrapper, themeClass, className)}
    >
      <AnimatePresence>
        {showArrows && canScrollLeft && (
          <motion.button
            key="arrow-left"
            initial={{
              opacity: 0,
              x: -10,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -10,
            }}
            transition={{
              duration: 0.2,
            }}
            className={clsx(styles.arrow, styles.arrowLeft)}
            onClick={() => scrollByDirection(-1)}
            aria-label="Scroll para esquerda"
            whileHover={{
              scale: 1.12,
            }}
            whileTap={{
              scale: 1.0,
            }}
          >
            <span className={styles.overlayGradientLeft} aria-hidden />
            <LuChevronLeft size={24} color="currentColor" />
          </motion.button>
        )}
      </AnimatePresence>

      <div
        ref={sliderRef as React.RefObject<HTMLDivElement>}
        className={clsx(
          styles.sliderTrack,
          {
            [styles.dragging]: isDragging,
          },
          maskClass,
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className={styles.sliderContent}
          style={{
            gap: `${gap}px`,
          }}
        >
          {items.map((item, index) => {
            const isVisible = visibleIndices.has(index);
            return (
              <motion.div
                key={index}
                data-index={index}
                ref={registerElement}
                className={styles.sliderItem}
                style={{
                  width: `${effectiveItemWidth}px`,
                  minWidth: `${effectiveItemWidth}px`,
                }}
                initial={{
                  scale: 0.85,
                  opacity: 0,
                }}
                animate={{
                  scale: isVisible ? 1 : 0.92,
                  opacity: isVisible ? 1 : 0.6,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  duration: 0.36,
                }}
                onClick={handleItemClick}
              >
                {renderItem(item, index)}
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showArrows && canScrollRight && (
          <motion.button
            key="arrow-right"
            initial={{
              opacity: 0,
              x: 10,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: 10,
            }}
            transition={{
              duration: 0.2,
            }}
            className={clsx(styles.arrow, styles.arrowRight)}
            onClick={() => scrollByDirection(1)}
            aria-label="Scroll para direita"
            whileHover={{
              scale: 1.12,
            }}
            whileTap={{
              scale: 1.0,
            }}
          >
            <span className={styles.overlayGradientRight} aria-hidden />
            <LuChevronRight size={24} color="currentColor" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
