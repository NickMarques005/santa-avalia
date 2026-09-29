import React from "react";
import clsx from "clsx";
import styles from "./FloatingPanelWrapper.module.scss";
import { FloatingPanelWrapperProps } from "./types";

// Envolve um FloatingPanelContent (children) e um overlay (ex: um
// RetractableSidebar `contained`) como irmãos dentro de um container
// position: relative próprio. Isso mantém o overlay fora da hierarquia/scroll
// do children — ele fica posicionado (position: absolute; inset: 0) relativo
// a este wrapper, não ao FloatingPanelContent (que tem overflow-y: auto),
// então não é arrastado quando o conteúdo interno rola.
const FloatingPanelWrapper: React.FC<FloatingPanelWrapperProps> = ({
  overlay,
  children,
  className,
}) => {
  return (
    <div className={clsx(styles.wrapper, className)}>
      {children}
      {overlay}
    </div>
  );
};

export default FloatingPanelWrapper;
