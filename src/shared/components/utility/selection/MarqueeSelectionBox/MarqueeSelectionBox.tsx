import React from "react";
import clsx from "clsx";
import styles from "./MarqueeSelectionBox.module.scss";
import { MarqueeSelectionBoxProps } from "./types";

// Componente puramente visual do gesto de Marquee Selection — a lógica de
// arrasto/hit-test vive em `useMarqueeSelection` (shared/hooks/ui/selection).
// Precisa ser renderizado dentro de um container com `position: relative`
// pra que left/top (coordenadas locais já calculadas pelo hook) fiquem
// corretos.
const MarqueeSelectionBox: React.FC<MarqueeSelectionBoxProps> = ({
  rect,
  themeColor = "blue",
  className,
}) => {
  if (!rect) return null;

  return (
    <div
      className={clsx(
        styles.marqueeSelectionBox,
        `marquee-selection-box--${themeColor}`,
        className,
      )}
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      }}
    />
  );
};

export default MarqueeSelectionBox;
