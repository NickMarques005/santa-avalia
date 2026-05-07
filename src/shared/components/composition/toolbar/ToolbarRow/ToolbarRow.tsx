import React from "react";
import clsx from "clsx";
import styles from "./ToolbarRow.module.scss";
import { ToolbarRowProps } from "./types";
import HorizontalScrollSlider from "../../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";

const ToolbarRow: React.FC<ToolbarRowProps> = ({
  spacingContent = false,
  className,
  children,
  ...rest
}) => (
  <div className={clsx(styles.barRow)} {...rest}>
    <HorizontalScrollSlider>
      <div
        className={clsx(
          styles.content,
          spacingContent && styles.spacingContent,
          className,
        )}
      >
        {children}
      </div>
    </HorizontalScrollSlider>
  </div>
);

export default ToolbarRow;
