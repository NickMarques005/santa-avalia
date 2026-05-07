import React from "react";
import styles from "./DefaultControlRow.module.scss";
import clsx from "clsx";
import { DefaultControlRowProps } from "./types";

const DefaultControlRow: React.FC<DefaultControlRowProps> = ({
  children,
  className = "",
  gap = "1.5rem",
  justifyContent = "space-between",
  alignItems = "center",
  wrap = true,
  fullWidth = true,
}) => {
  const cssVars = {
    ["--row-gap"]: gap,
    ["--row-justify"]: justifyContent,
    ["--row-align"]: alignItems,
  } as React.CSSProperties;

  return (
    <div
      className={clsx(
        styles.controlRow,
        wrap && styles.wrap,
        fullWidth && styles.fullWidth,
        className,
      )}
      style={cssVars}
    >
      {children}
    </div>
  );
};

export default DefaultControlRow;
