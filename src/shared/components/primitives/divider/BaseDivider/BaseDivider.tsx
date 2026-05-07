import React from "react";
import styles from "./BaseDivider.module.scss";
import clsx from "clsx";
import { BaseDividerProps } from "./types";

const BaseDivider: React.FC<BaseDividerProps> = ({
  margin,
  width,
  maxWidth,
  color,
  thickness,
  radius,
  className,
  style,
}) => {
  const inlineStyle: React.CSSProperties = {
    ...(margin !== undefined ? { margin } : {}),
    ...(width !== undefined ? { width } : {}),
    ...(maxWidth !== undefined ? { maxWidth } : {}),
    ...(thickness !== undefined ? { height: thickness } : {}),
    ...(color !== undefined ? { backgroundColor: color } : {}),
    ...(radius !== undefined ? { borderRadius: radius } : {}),
    ...style,
  };

  return (
    <div
      className={clsx(styles.divider, className)}
      style={inlineStyle}
    />
  );
};

export default BaseDivider;