// FormRow.tsx
import React, { CSSProperties } from "react";
import classNames from "classnames";
import styles from "./FormRow.module.scss";
import type { FormRowProps } from "./types";

const FormRow: React.FC<FormRowProps> = ({
  children,
  className,
  gap = "1rem",
  cols,
  minChildWidth,
  align = "start",
  justify = "start",
  style: styleProp,
  ...rest
}) => {
  const style: CSSProperties = {
    gap: gap,
    // alinhamentos
    alignItems: align,
    justifyItems: justify === "stretch" ? "stretch" : undefined,
    justifyContent:
      justify === "start" || justify === "center" || justify === "space-between"
        ? justify
        : undefined,
    ...styleProp,
  };

  if (cols && !minChildWidth) {
    style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
  } else if (minChildWidth) {
    style.gridTemplateColumns = `repeat(auto-fit, minmax(${minChildWidth}, 1fr))`;
  }

  return (
    <div
      className={classNames(styles.row, className)}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
};

export default FormRow;
