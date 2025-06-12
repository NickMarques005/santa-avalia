import React from "react";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import styles from "./BaseMessage.module.scss";
import { BaseMessageProps } from "./types";
import clsx from "clsx";

const BaseMessage: React.FC<BaseMessageProps> = ({
  iconName,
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
        className
      )}
      style={style}
    >
      {iconName && <BaseIcon name={iconName} color={iconColor} size={iconSize} />}
      <span>{messageText}</span>
    </div>
  );
};

export default BaseMessage;
