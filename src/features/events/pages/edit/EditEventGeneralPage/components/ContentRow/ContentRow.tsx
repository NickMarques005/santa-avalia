import React from "react";
import styles from "./ContentRow.module.scss";
import { ContentRowProps } from "./types";
import clsx from "clsx";

const ContentRow: React.FC<ContentRowProps> = ({
  children,
  gap = "0.25rem",
  columns,
  className,
}) => {
  return (
    <div
      className={clsx(styles.contentRow, className)}
      style={{
        gap,
        ...(columns && { gridTemplateColumns: columns }),
      }}
    >
      {children}
    </div>
  );
};

export default ContentRow;
