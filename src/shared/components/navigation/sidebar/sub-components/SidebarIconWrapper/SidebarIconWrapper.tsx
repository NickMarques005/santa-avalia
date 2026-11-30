import React from "react";
import clsx from "clsx";
import NeuroNoiseShader from "@/shared/components/primitives/background/NeuroNoiseShader";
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
  variant = "default",
}) => {
  const Icon =
    isActive && item.iconActive ? item.iconActive : (item.icon ?? "");
  const renderBadge = () => {
    if (!badge) return null;
    return <div className={styles.badgeContainer}>{badge}</div>;
  };
  return (
    <div className={clsx(styles.wrapper, className)}>
      {variant === "live" && (
        <div className={styles.caustics} aria-hidden>
          <NeuroNoiseShader scale={0.05} intensity={0.6} speed={2} color={"#f9999c"} highlight={"#fff3f9"} />
        </div>
      )}
      {Icon && (
        <Icon
          color={isActive ? activeColor : color}
          size={size}
          className={variant === "live" ? styles.iconOverCaustics : undefined}
        />
      )}
      {renderBadge()}
    </div>
  );
};

export default SidebarIconWrapper;
