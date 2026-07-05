import React from "react";
import clsx from "clsx";
import styles from "./LocalDotPagination.module.scss";

interface LocalDotPaginationProps {
  total: number;
  activeIndex: number;
  onDotClick?: (index: number) => void;
  className?: string;
  activeDotColor?: string;
  dotSize?: number;
  activeDotWidth?: number;
}

const LocalDotPagination: React.FC<LocalDotPaginationProps> = ({
  total,
  activeIndex,
  onDotClick,
  className,
  activeDotColor,
  dotSize,
  activeDotWidth,
}) => {
  const cssVars = {
    ...(activeDotColor && { "--dot-active-color": activeDotColor }),
    ...(dotSize && { "--dot-size": `${dotSize}px` }),
    ...(activeDotWidth && { "--dot-active-width": `${activeDotWidth}px` }),
  } as React.CSSProperties;

  return (
    <div
      className={clsx(styles.container, className)}
      role="tablist"
      aria-label="Navegação de slides"
      style={Object.keys(cssVars).length ? cssVars : undefined}
    >
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === activeIndex}
          aria-label={`Slide ${i + 1} de ${total}`}
          className={clsx(styles.dot, i === activeIndex && styles.active)}
          onClick={() => onDotClick?.(i)}
        />
      ))}
    </div>
  );
};

export default LocalDotPagination;
