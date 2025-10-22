import React from "react";
import clsx from "clsx";
import styles from "./ToolbarRow.module.scss";
import { ToolbarRowProps } from "./types";

const ToolbarRow: React.FC<ToolbarRowProps> = ({
  spacingContent = false,
  className,
  children,
  ...rest
}) => (
  <div
    className={clsx(styles.barRow, spacingContent && styles.spacingContent, className)}
    {...rest}
  >
    {children}
  </div>
);

export default ToolbarRow;