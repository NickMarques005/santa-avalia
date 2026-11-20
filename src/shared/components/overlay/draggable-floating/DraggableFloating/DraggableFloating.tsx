import React from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import useDraggableFloating, {
  type UseDraggableFloatingOptions,
} from "@/shared/hooks/ui/drag/useDraggableFloating";
import styles from "./DraggableFloating.module.scss";

interface DraggableFloatingProps extends UseDraggableFloatingOptions {
  children: React.ReactNode;
  /** Rótulo acessível do widget (anunciado junto da dica das setas). */
  ariaLabel: string;
  /** Classe da área permitida — use pra somar insets (sidebar, bottom nav) via `--floating-inset-*`. */
  boundsClassName?: string;
  className?: string;
}

/**
 * Casca arrastável e sem domínio: portal no body, camada fixa, posição e snap na borda.
 * O conteúdo vem por children; quem quiser reagir ao lado atual lê `data-side` no CSS.
 */
const DraggableFloating: React.FC<DraggableFloatingProps> = ({
  children,
  ariaLabel,
  boundsClassName,
  className,
  ...options
}) => {
  const { ref, boundsRef, side, handlers } = useDraggableFloating<HTMLDivElement>(options);

  return createPortal(
    <div ref={boundsRef} className={clsx(styles.bounds, boundsClassName)}>
      <div
        ref={ref}
        role="group"
        aria-label={ariaLabel}
        aria-roledescription="widget arrastável"
        aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
        data-side={side}
        className={clsx(styles.floating, className)}
        {...handlers}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default DraggableFloating;
