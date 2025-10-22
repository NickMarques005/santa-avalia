import React from "react";
import styles from "./EmptyListFallback.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { EmptyListFallbackProps } from "./types";

const EmptyListFallback: React.FC<EmptyListFallbackProps> = ({
  iconName,
  message,
  iconSize = 32,
  className,
}) => {
  return (
    <div className={`${styles.emptyContainer} ${className ?? ""}`}>
      <div className={styles.iconContainer}>
        <BaseIcon name={iconName} size={iconSize} />
      </div>
      <p>{message}</p>
    </div>
  );
};

export default EmptyListFallback;