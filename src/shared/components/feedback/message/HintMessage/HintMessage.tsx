import React, { useState } from "react";
import clsx from "clsx";
import styles from "./HintMessage.module.scss";
import { HintMessageProps } from "./types";
import { LuInfo } from "react-icons/lu";
import MessageDismissButton from "../MessageDismissButton";

const HintMessage: React.FC<HintMessageProps> = ({
  children,
  variant = "info",
  themeColor,
  icon: Icon = LuInfo,
  iconSize = 14,
  className,
  dismissible = true,
  onDismiss,
}) => {
  const [dismissed, setDismissed] = useState(false);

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
  if (dismissible && dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      className={clsx(styles.hintMessage, variantClass, className)}
      style={customStyle}
    >
      <div className={styles.iconWrapper}>
        {Icon && <Icon size={iconSize} color="currentColor" />}
      </div>
      <div className={styles.content}>{children}</div>
      {dismissible && <MessageDismissButton compact onClick={handleDismiss} />}
    </div>
  );
};
export default HintMessage;
