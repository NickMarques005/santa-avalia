import React from "react";
import clsx from "clsx";
import styles from "./BaseViewContainer.module.scss";
import { BaseViewContainerProps } from "./types";

// Região rolável mais simples possível — só overflow-y + scrollbar do app.
// Sem padding, sem gap, sem estrutura de "wrapper" interna. Base pro
// FormViewContainer (que já vem com esses extras) e pra qualquer view que
// precise de um scroll container totalmente customizado.
const BaseViewContainer: React.FC<BaseViewContainerProps> = ({
  children,
  className,
  style,
  id,
  "aria-label": ariaLabel,
}) => (
  <div
    className={clsx(styles.container, className)}
    style={style}
    id={id}
    aria-label={ariaLabel}
  >
    {children}
  </div>
);

export default BaseViewContainer;
