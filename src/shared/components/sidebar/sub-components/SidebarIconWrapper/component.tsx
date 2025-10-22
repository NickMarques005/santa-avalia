import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./SidebarIconWrapper.module.scss";
import { SidebarIconWrapperProps } from "./types";

const SidebarIconWrapper: React.FC<SidebarIconWrapperProps> = ({
  item,
  isActive = false,
  color = "rgba(250, 250, 250, 0.6)",
  activeColor = "#ffffff",
  size = 18,
  badge,
  className = "",
}) => {
  const iconName = (isActive && item.iconActive) ? item.iconActive : (item.icon ?? "");

  const renderBadge = () => {
    if (!badge) return null;
    return <div className={styles.badgeContainer}>{badge}</div>;
  };

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <BaseIcon name={iconName} color={isActive ? activeColor : color} size={size} />
      {renderBadge()}
    </div>
  );
};

export default SidebarIconWrapper;
