import { useRef } from "react";
import styles from "./HorizontalScrollSlider.module.scss";
import { HorizontalScrollSliderProps } from "./types";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useHorizontalScrollState } from "./useHorizontalScrollState";
const SCROLL_AMOUNT = 150;

type Props = HorizontalScrollSliderProps & {
  buttonVariant?: "filled" | "ghost";
  iconColor?: string;
};

const HorizontalScrollSlider = ({
  children,
  buttonVariant = "filled",
  iconColor = "#252525ff",
}: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { canScrollLeft, canScrollRight, hasOverflow } =
    useHorizontalScrollState(containerRef, [children]);

  const handleScroll = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;
    const amount = direction === "left" ? -SCROLL_AMOUNT : SCROLL_AMOUNT;
    el.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  };
  const leftClass = [
    styles.scrollLeftOverlay,
    !canScrollLeft ? styles.hidden : "",
  ].join(" ");
  const rightClass = [
    styles.scrollRightOverlay,
    !canScrollRight ? styles.hidden : "",
  ].join(" ");
  const maskClass =
    canScrollLeft && canScrollRight
      ? styles.maskedBoth
      : canScrollLeft
        ? styles.maskedLeft
        : canScrollRight
          ? styles.maskedRight
          : "";

  return (
    <div className={styles.wrapper}>
      <div
        ref={containerRef}
        className={`${styles.scrollContainer} ${maskClass}`}
        role="group"
        aria-label="Scrollable list"
        aria-hidden={!hasOverflow}
      >
        {children}
      </div>

      <button
        type="button"
        className={leftClass}
        onClick={() => handleScroll("left")}
        aria-hidden={!canScrollLeft}
        aria-label="Rolar para esquerda"
        disabled={!canScrollLeft}
      >
        <span className={styles.overlayGradientLeft} aria-hidden />
        <span
          className={`${styles.iconContainer} ${buttonVariant === "filled" ? styles.iconFilled : styles.iconGhost}`}
          aria-hidden
        >
          <FaChevronLeft size={14} color={iconColor} />
        </span>
      </button>

      <button
        type="button"
        className={rightClass}
        onClick={() => handleScroll("right")}
        aria-hidden={!canScrollRight}
        aria-label="Rolar para direita"
        disabled={!canScrollRight}
      >
        <span className={styles.overlayGradientRight} aria-hidden />
        <span
          className={`${styles.iconContainer} ${buttonVariant === "filled" ? styles.iconFilled : styles.iconGhost}`}
          aria-hidden
        >
          <FaChevronRight size={14} color={iconColor} />
        </span>
      </button>
    </div>
  );
};

export default HorizontalScrollSlider;
