import React from "react";
import styles from "./BaseMessage.module.scss";
import { BaseMessageProps } from "./types";
import clsx from "clsx";

const BaseMessage: React.FC<BaseMessageProps> = ({
  icon: Icon,
  iconColor,
  iconSize,
  messageText,
  variant,
  className,
  style,
}) => {
  return (
    <div
      className={clsx(
        styles.messageContainer,
        {
          [styles.customWhite]: variant === "custom-white",
        },
        className,
      )}
      style={style}
    >
      {Icon && <Icon color={iconColor} size={iconSize} />}
      <span>{messageText}</span>
    </div>
  );
};
export default BaseMessage;
