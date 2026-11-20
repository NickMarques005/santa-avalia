import React from "react";
import clsx from "clsx";
import styles from "./CustomWrapper.module.scss";
import { CustomWrapperProps } from "./types";

const CustomWrapper: React.FC<CustomWrapperProps> = ({
  children,
  variant = "elevated",
  padding,
  gap,
  className = "",
  hoverable = false,
  clickable = false,
  onClick,
  id,
  role,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  "aria-describedby": ariaDescribedby,
  style,
  fullHeight = true,
  "data-testid": dataTestId,
}) => {
  const isClickable = clickable || !!onClick;

  const inlineStyle = padding || gap ? { ...style, padding, gap } : style;

  // Props de acessibilidade
  const accessibilityProps = {
    role,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-describedby": ariaDescribedby,
  };

  return (
    <div
      id={id}
      className={clsx(
        styles.customWrapper,
        styles[`variant-${variant}`],
        {
          [styles.hoverable]: hoverable,
          [styles.clickable]: isClickable,
          [styles.fullHeight]: fullHeight,
        },
        className,
      )}
      style={inlineStyle}
      onClick={onClick}
      data-testid={dataTestId}
      {...accessibilityProps}
    >
      {children}
    </div>
  );
};

export default CustomWrapper;
