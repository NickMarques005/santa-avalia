import React from "react";
import clsx from "clsx";
import BaseViewContainer from "../BaseViewContainer";
import styles from "./FormViewContainer.module.scss";
import { FormViewContainerProps } from "./types";

// Caso comum das views de floating panel (CreateEventFloatingPanel,
// EventInfoEditFloatingPanel, etc.): BaseViewContainer (scroll + app
// scrollbar) + um wrapper interno com padding/gap responsivos. Os cards de
// cada seção continuam sendo responsabilidade de quem usa (CustomWrapper),
// esse componente só resolve a casca de fora.
const FormViewContainer: React.FC<FormViewContainerProps> = ({
  children,
  className,
  contentClassName,
  gap,
  padding,
  stretch = false,
  style,
}) => {
  const contentStyle: React.CSSProperties = {
    ...(gap !== undefined && { gap: typeof gap === "number" ? `${gap}px` : gap }),
    ...(padding !== undefined && {
      padding: typeof padding === "number" ? `${padding}px` : padding,
    }),
  };

  return (
    <BaseViewContainer className={clsx(stretch && styles.stretch, className)} style={style}>
      <div
        className={clsx(styles.content, stretch && styles.contentStretch, contentClassName)}
        style={contentStyle}
      >
        {children}
      </div>
    </BaseViewContainer>
  );
};

export default FormViewContainer;
