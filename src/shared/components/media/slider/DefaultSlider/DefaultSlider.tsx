import React, { useRef } from "react";
import styles from "./DefaultSlider.module.scss";
import { DefaultSliderProps } from "./types";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
const DefaultSlider: React.FC<DefaultSliderProps> = ({
  children
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 300;
      const newScrollLeft = direction === "left" ? sliderRef.current.scrollLeft - scrollAmount : sliderRef.current.scrollLeft + scrollAmount;
      sliderRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth"
      });
    }
  };
  return <div className={styles.container}>
      <button className={`${styles.navButton} ${styles.navButtonLeft}`} onClick={() => scroll("left")} aria-label="Scroll left">
        <FaChevronLeft size={16} color="#64748b" />
      </button>

      <div className={styles.slider} ref={sliderRef}>
        <div className={styles.sliderContent}>{children}</div>
      </div>

      <button className={`${styles.navButton} ${styles.navButtonRight}`} onClick={() => scroll("right")} aria-label="Scroll right">
        <FaChevronRight size={16} color="#64748b" />
      </button>
    </div>;
};
export default DefaultSlider;