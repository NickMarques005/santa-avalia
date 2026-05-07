import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./BaseSkeletonContainer.module.scss";
import { BaseSkeletonContainerProps } from "./types";
import { useResizeObserver } from "@/shared/hooks/ui/useResizeObserver";

const BaseSkeletonContainer: React.FC<BaseSkeletonContainerProps> = ({
  loading,
  variant = "shimmer",
  opacity = 1,
  borderRadius = 6,
  className,
  style,
  display = "block",
  children,
  padding,
  measure = false,
}) => {
  const overlayClass = variant === "pulse" ? styles.overlayPulse : styles.overlayShimmer;

  // se measure = true, usamos o hook e aplicamos ref ao wrapper; overlay usa inset:0
  const { ref, rect } = useResizeObserver<HTMLDivElement>();

  // wrapper style: se measure, definimos width/height explícitas somente quando medimos (não obrigado)
  const measuredStyle = useMemo(() => {
    if (!measure || !rect) return {};
    return {
      width: `${Math.round(rect.width)}px`,
      height: `${Math.round(rect.height)}px`,
    } as React.CSSProperties;
  }, [measure, rect]);

  return (
    <div
      ref={measure ? ref : undefined}
      className={clsx(styles.wrapper, className)}
      style={{
        display,
        position: "relative",
        borderRadius,
        padding,
        ...measuredStyle,
        ...style,
      }}
      aria-hidden={loading ? false : true}
    >
      <div style={{ visibility: loading ? "hidden" : "visible" }}>{children}</div>

      {loading ? (
        <div
          className={clsx(styles.overlay, overlayClass)}
          style={{
            opacity,
            borderRadius,
          }}
          aria-hidden
        />
      ) : null}
    </div>
  );
};

export default BaseSkeletonContainer;