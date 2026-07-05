import React from "react";
import clsx from "clsx";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import styles from "./ControlsRow.module.scss";

const GAP = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
} as const;

type GapSize = keyof typeof GAP;
type Justify = "start" | "end" | "between" | "center";
type Align = "start" | "center" | "end" | "stretch";

const JUSTIFY: Record<Justify, string> = {
  start: styles.justifyStart,
  end: styles.justifyEnd,
  between: styles.justifyBetween,
  center: styles.justifyCenter,
};

const ALIGN: Record<Align, string> = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
  stretch: styles.alignStretch,
};

interface ControlsRowProps {
  children: React.ReactNode;
  // quando true, envolve em HorizontalScrollSlider e desativa wrapping
  scrollable?: boolean;
  justify?: Justify;
  align?: Align;
  // wrapping dos filhos. Default: true se não scrollable
  wrap?: boolean;
  gap?: GapSize;
  className?: string;
}

const ControlsRow: React.FC<ControlsRowProps> = ({
  children,
  scrollable = false,
  justify = "start",
  align = "center",
  wrap,
  gap = "md",
  className,
}) => {
  const shouldWrap = wrap ?? !scrollable;

  const inner = (
    <div
      className={clsx(
        scrollable ? styles.rowScrollable : styles.row,
        JUSTIFY[justify],
        ALIGN[align],
        shouldWrap && styles.wrap,
        className,
      )}
      style={{ gap: GAP[gap] }}
    >
      {children}
    </div>
  );

  return scrollable ? (
    <HorizontalScrollSlider>{inner}</HorizontalScrollSlider>
  ) : (
    inner
  );
};

export default ControlsRow;
