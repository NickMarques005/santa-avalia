import React from "react";
import clsx from "clsx";
import styles from "./HintMessage.module.scss";
import { HintMessageProps } from "./types";
import { LuInfo } from "react-icons/lu";

const HintMessage: React.FC<HintMessageProps> = ({
  children,
  variant = "info",
  themeColor,
  icon: Icon = LuInfo,
  iconSize = 14,
  className,
}) => {
  const variantClass = themeColor ? undefined : styles[`variant-${variant}`];

  // Gera as cores dinamicamente baseado no themeColor
  const customStyle = themeColor
    ? ({
        "--hint-bg": `${themeColor}10`,
        "--hint-border": `${themeColor}30`,
        "--hint-text": themeColor,
        "--hint-icon": themeColor,
      } as React.CSSProperties)
    : undefined;
  return (
    <div
      className={clsx(styles.hintMessage, variantClass, className)}
      style={customStyle}
    >
      <div className={styles.iconWrapper}>
        {Icon && <Icon size={iconSize} color="currentColor" />}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};
export default HintMessage;
