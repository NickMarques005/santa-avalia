import React from "react";
import clsx from "clsx";
import styles from "./DragOverlayShell.module.scss";
import { DragOverlayShellProps } from "./types";

// Wrapper genérico pra dentro de <DragOverlay> (dnd-kit) — extraído do
// padrão repetido em BuilderContentDragOverlay/BuilderSectionDragOverlay/
// BuilderToolboxDragOverlay (form-builder), que reimplementavam o mesmo
// forwardRef+className em cada um. Sem conhecimento do conteúdo — quem usa
// decide o que renderizar dentro via children.
const DragOverlayShell = React.forwardRef<HTMLDivElement, DragOverlayShellProps>(
  ({ children, className }, ref) => (
    <div ref={ref} className={clsx(styles.shell, className)}>
      {children}
    </div>
  ),
);

DragOverlayShell.displayName = "DragOverlayShell";

export default DragOverlayShell;
