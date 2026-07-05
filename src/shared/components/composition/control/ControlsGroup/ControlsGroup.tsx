import React from "react";
import clsx from "clsx";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import styles from "./ControlsGroup.module.scss";

const GAP = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
} as const;

type GapSize = keyof typeof GAP;
type Align = "start" | "center" | "end";

const ALIGN: Record<Align, string> = {
  start: styles.alignStart,
  center: styles.alignCenter,
  end: styles.alignEnd,
};

interface ControlsGroupProps {
  children: React.ReactNode;
  gap?: GapSize;
  wrap?: boolean;
  scrollable?: boolean;
  align?: Align;
  className?: string;
}

const ControlsGroup: React.FC<ControlsGroupProps> = ({
  children,
  gap = "sm",
  wrap = false,
  scrollable = false,
  align = "center",
  className,
}) => {
  const inner = (
    <div
      className={clsx(
        styles.group,
        scrollable ? styles.groupScrollable : wrap && styles.wrap,
        ALIGN[align],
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

export default ControlsGroup;
