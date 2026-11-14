import React from "react";
import clsx from "clsx";
import styles from "./AvatarCornerBadge.module.scss";
import type { AvatarCornerBadgeProps } from "./types";

// Selo circular sobreposto a um canto do avatar (líder, concluído, pendente...). Posiciona-se em absoluto: o pai do
// avatar precisa ter `position: relative`.
const AvatarCornerBadge: React.FC<AvatarCornerBadgeProps> = ({
  icon: Icon,
  background = "#6b7280",
  color = "#fff",
  size = 16,
  iconSize,
  ringColor = "#fff",
  ringWidth = 2,
  position = "bottom-right",
  offset = -2,
  title,
  className,
  style,
}) => {
  const [vertical, horizontal] = position.split("-") as ["top" | "bottom", "left" | "right"];

  return (
    <span
      className={clsx(styles.badge, className)}
      title={title}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{
        width: size,
        height: size,
        background,
        color,
        [vertical]: offset,
        [horizontal]: offset,
        boxShadow: ringColor ? `0 0 0 ${ringWidth}px ${ringColor}` : undefined,
        ...style,
      }}
    >
      {Icon && <Icon size={iconSize ?? Math.round(size * 0.6)} color="currentColor" aria-hidden="true" />}
    </span>
  );
};

export default AvatarCornerBadge;
