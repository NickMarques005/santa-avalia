import React from "react";
import styles from "./BaseBadge.module.scss";
import clsx from "clsx";
import { BaseBadgeProps } from "./types";

const BaseBadge: React.FC<BaseBadgeProps> = ({
  content,
  max = 99,
  className,
  style,
  variant = "counter",
  size = "md",
}) => {
  if (variant === "dot") {
    return <span className={clsx(styles.badgeDot, className)} style={style} />;
  }

  if (!content || Number(content) <= 0) return null;

  const displayContent =
    typeof content === "number" && content > max ? `${max}+` : content;

  return (
    <span
      className={clsx(
        styles.badgeBase,
        styles[`variant--${variant}`],
        styles[`size--${size}`],
        className,
      )}
      style={style}
    >
      {displayContent}
    </span>
  );
};

export default BaseBadge;
