import { useRef, useState, useEffect } from "react";
import styles from "./HorizontalScrollSlider.module.scss";
import { HorizontalScrollSliderProps } from "./types";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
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
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);

  const updateScrollState = () => {
    const el = containerRef.current;
    if (!el) return;
    // left/right
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    // overflow detection
    setHasOverflow(el.scrollWidth > el.clientWidth + 1);
  };
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    updateScrollState();

    // scroll listener
    el.addEventListener("scroll", updateScrollState, {
      passive: true,
    });
    // window resize listener
    window.addEventListener("resize", updateScrollState);

    // ResizeObserver para content changes / layout shifts
    let ro: ResizeObserver | null = null;
    try {
      ro = new ResizeObserver(() => updateScrollState());
      ro.observe(el);
      // também observe o scrollWidth changes: observar o elemento interno pode ser útil
      Array.from(el.children).forEach((ch) => {
        try {
          ro?.observe(ch as Element);
        } catch {
          /* ignore */
        }
      });
    } catch (err) {
      console.error("Erro ao utilizar ResizeObserver: ", err);
    }
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (ro) {
        try {
          ro.disconnect();
        } catch (err) {
          console.error("Erro ao desconectar ResizeObserver", err);
        }
        ro = null;
      }
    };
  }, [children]); // re-run quando children mudarem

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
          <FaChevronLeft size={16} color={iconColor} />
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
          <FaChevronRight size={16} color={iconColor} />
        </span>
      </button>
    </div>
  );
};

export default HorizontalScrollSlider;
