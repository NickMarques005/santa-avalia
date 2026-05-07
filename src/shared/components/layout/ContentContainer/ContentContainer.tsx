import React from "react";
import clsx from "clsx";
import styles from "./ContentContainer.module.scss";
import { ContentContainerProps } from "./types";

const ContentContainer: React.FC<ContentContainerProps> = ({
  children,
  className,
  containerClassName,
  maxWidth = "sm",
  card = false,
  noPadding = false,
}) => {
  return (
    <div className={styles.wrapper}>
      <div
        className={clsx(
          styles.content,
          styles[`maxWidth-${maxWidth}`],
          card && styles.card,
          className
        )}
      >
        <section
          className={clsx(
            styles.container,
            noPadding && styles.noPadding,
            containerClassName
          )}
        >
          {children}
        </section>
      </div>
    </div>
  );
};

export default ContentContainer;