import React from "react";
import styles from "./IconWrapper.module.scss";
import { IconWrapperProps } from "./types";
import { FaRegSquare } from "react-icons/fa6";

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
  const EffectiveIcon = (isActive && (iconActive ?? item?.iconActive))
    ? (iconActive ?? item?.iconActive)
    : (icon ?? item?.icon ?? FaRegSquare);
  const effectiveColor = isActive ? (activeColor ?? color) : color;

  return (
    <div className={`${styles.wrapper} ${className}`} aria-label={ariaLabel}>
      { EffectiveIcon && <EffectiveIcon color={effectiveColor} size={size} />}
      {badge ? <div className={styles.badgeContainer}>{badge}</div> : null}
    </div>
  );
};

export default IconWrapper;
