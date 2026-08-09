import React from "react";
import clsx from "clsx";
import styles from "./ToolbarGroup.module.scss";
import { ToolbarGroupProps } from "./types";
import HorizontalScrollSlider from "../../../media/slider/HorizontalScrollSlider/HorizontalScrollSlider";

const ToolbarGroup: React.FC<ToolbarGroupProps> = ({
  spacingContent = false,
  wrap = false,
  grow = false,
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
    <div className={clsx(styles.groupWrap, grow && styles.grow)} {...rest}>
      {wrap ? (
        content
      ) : (
        <HorizontalScrollSlider>{content}</HorizontalScrollSlider>
      )}
    </div>
  );
};

export default ToolbarGroup;
