import React from "react";
import clsx from "clsx";
import styles from "./TagBadge.module.scss";
import { TagBadgeProps } from "./types";

const TagBadge: React.FC<TagBadgeProps> = ({
  label,
  icon: Icon,
  className,
  customColor,
}) => {
  return (
    <span
      className={clsx(styles.tagBadge, className)}
      style={
        customColor
          ? {
              color: customColor,
              background: `color-mix(in srgb, ${customColor} 15%, white)`,
            }
          : undefined
      }
    >
      {Icon && <Icon size={12} color="currentColor" />}
      {label}
    </span>
  );
};

export default TagBadge;
