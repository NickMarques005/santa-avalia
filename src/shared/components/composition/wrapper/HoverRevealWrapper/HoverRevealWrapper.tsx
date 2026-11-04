import React from "react";
import clsx from "clsx";
import { useCanHover } from "@/shared/hooks/ui/useCanHover";
import { HoverRevealWrapperProps } from "./types";
import styles from "./HoverRevealWrapper.module.scss";

// Revela `reveal` sobre `children` via CSS (:hover/:focus-within), não via
// onMouseEnter/Leave em JS — isso evita perder o estado quando o slot
// revelado abre um portal (ex: ActionDropdown), já que o mouse pode sair
// da área do wrapper enquanto o portal continua aberto, mas o trigger
// segue focado (:focus-within permanece verdadeiro). Em telas sem hover
// real (useCanHover) o slot fica sempre visível. Quando o wrapper cobre só parte do card (ex.: a capa), marque a raiz do
// card com `data-hover-reveal-root` para o slot aparecer no hover do card inteiro. `visible` força a
// exibição quando isso não for suficiente (ex: manter visível enquanto um
// dropdown interno está aberto, via onOpenChange do dropdown).
const HoverRevealWrapper: React.FC<HoverRevealWrapperProps> = ({
  children,
  reveal,
  position = "top-right",
  visible = false,
  revealOnHover = true,
  className,
  revealClassName,
  stopRevealClickPropagation = true,
}) => {
  const canHover = useCanHover();
  const hoverReveal = revealOnHover && canHover;

  return (
    <div className={clsx(styles.wrapper, className)}>
      {children}

      <div
        className={clsx(
          styles.revealSlot,
          styles[`position-${position}`],
          hoverReveal && styles.revealSlotHoverReveal,
          visible && styles.revealSlotVisible,
          revealClassName,
        )}
        onClick={
          stopRevealClickPropagation ? (e) => e.stopPropagation() : undefined
        }
      >
        {reveal}
      </div>
    </div>
  );
};

export default HoverRevealWrapper;
