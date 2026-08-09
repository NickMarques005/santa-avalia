import React from "react";
import clsx from "clsx";
import styles from "./ToolbarRow.module.scss";
import { ToolbarRowProps } from "./types";
import HorizontalScrollSlider from "../../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";

const ToolbarRow: React.FC<ToolbarRowProps> = ({
  spacingContent = false,
  wrap = false,
  className,
  children,
  ...rest
}) => {
  const content = (
    <div
      className={clsx(
        styles.content,
        spacingContent && styles.spacingContent,
        wrap && styles.wrap,
        className,
      )}
    >
      {children}
    </div>
  );

  return (
    <div className={styles.barRow} {...rest}>
      {wrap ? content : <HorizontalScrollSlider>{content}</HorizontalScrollSlider>}
    </div>
  );
};

export default ToolbarRow;