import { forwardRef } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./ScreenSidePanel.module.scss";
import { ScreenSidePanelProps } from "./types";

// Primitiva de layout: um painel fixo na borda direita da viewport, com o
// topo alinhado a `topOffset` (tipicamente a altura animada do header da
// página) — usado internamente pelo RetractableSidebar (modo push/overlay/
// default) e livre pra qualquer outra página que precise de um painel fixo à
// direita sem passar por ele.
const ScreenSidePanel = forwardRef<HTMLDivElement, ScreenSidePanelProps>(
  (
    { topOffset, width, compensateScrollbar = true, className, ...motionProps },
    ref,
  ) => (
    <motion.div
      ref={ref}
      className={clsx(
        styles.panel,
        compensateScrollbar && styles.compensateScrollbar,
        className,
      )}
      // min() com 100% impede o painel de estourar a largura disponível em
      // telas menores — mesma regra que o FloatingPanel já aplica via
      // width:100%/max-width (ver BaseFloatingPanel.module.scss).
      style={{ top: topOffset ?? 0, width: `min(${width}, 100%)` }}
      {...motionProps}
    />
  ),
);

ScreenSidePanel.displayName = "ScreenSidePanel";

export default ScreenSidePanel;
