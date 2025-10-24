import React from "react";
import clsx from "clsx";
import styles from "./FormCustomWrapper.module.scss";
import { FormCustomWrapperProps } from "./types";

const FormCustomWrapper: React.FC<FormCustomWrapperProps> = ({
  children,
  variant = "elevated",
  padding,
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

  const inlineStyle = padding ? { ...style, padding } : style;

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
        styles.formCustomWrapper,
        styles[`variant-${variant}`],
        {
          [styles.hoverable]: hoverable,
          [styles.clickable]: isClickable,
          [styles.fullHeight]: fullHeight,
        },
        className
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

export default FormCustomWrapper;