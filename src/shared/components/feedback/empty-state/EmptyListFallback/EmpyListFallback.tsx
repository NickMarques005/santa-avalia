import React from "react";
import styles from "./EmptyListFallback.module.scss";
import { EmptyListFallbackProps } from "./types";

const EmptyListFallback: React.FC<EmptyListFallbackProps> = ({
  icon: Icon,
  message,
  iconSize = 32,
  className,
}) => {
  return (
    <div className={`${styles.emptyContainer} ${className ?? ""}`}>
      <div className={styles.iconContainer}>
        {Icon && <Icon size={iconSize} color="currentColor" />}
      </div>
      <p>{message}</p>
    </div>
  );
};

export default EmptyListFallback;
