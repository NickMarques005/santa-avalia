import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./IconWrapper.module.scss";
import { IconWrapperProps } from "./types";

const IconWrapper: React.FC<IconWrapperProps> = ({
  icon,
  iconActive,
  item,
  isActive = false,
  color = "currentColor",
  activeColor,
  size = 16,
  badge,
  className = "",
  ["aria-label"]: ariaLabel,
}) => {
  const effectiveIcon = (isActive && (iconActive ?? item?.iconActive)) ? (iconActive ?? item?.iconActive) : (icon ?? item?.icon ?? "");
  const effectiveColor = isActive ? (activeColor ?? color) : color;

  return (
    <div className={`${styles.wrapper} ${className}`} aria-label={ariaLabel}>
      <BaseIcon name={effectiveIcon || "FaRegSquare"} color={effectiveColor} size={size} />
      {badge ? <div className={styles.badgeContainer}>{badge}</div> : null}
    </div>
  );
};

export default IconWrapper;
