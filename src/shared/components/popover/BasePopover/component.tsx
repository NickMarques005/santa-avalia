import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, MotionProps, Variants } from "framer-motion";
import styles from "./BasePopover.module.scss";
import { BasePopoverProps, DEFAULT_POPOVER_PLACEMENT } from "./types";
import { useBasePopoverBehavior } from "./hooks/useBasePopoverBehavior";
import { dropIn } from "../popoverAnimations";

type Props = BasePopoverProps & MotionProps;

function normalizeSize(v: unknown): string | undefined {
  if (v == null) return undefined;
  if (typeof v === "number") return `${v}px`;
  if (typeof v === "string") return v;
  return undefined;
}

const BasePopover: React.FC<Props> = ({
  isOpen,
  onClose,
  children,
  className,
  animation = dropIn,
  style,
  triggerRef,
  autoPosition = true,
  placement = DEFAULT_POPOVER_PLACEMENT,
  ...motionProps
}) => {
  const { setFloatingRef, floatingStyle } = useBasePopoverBehavior({
    isOpen,
    onClose,
    triggerRef,
    placement,
    autoPosition,
  });

  if (typeof document === "undefined") return null;

  // Extrair valores disponíveis calculados pelo floating
  const floatingMaxHeight = normalizeSize((floatingStyle as any)?.maxHeight);
  const floatingMaxWidth = normalizeSize((floatingStyle as any)?.maxWidth);

  // Extrair valores do usuário
  const userMaxHeight = normalizeSize((style as any)?.maxHeight);
  const userHeight = normalizeSize((style as any)?.height);
  const userMaxWidth = normalizeSize((style as any)?.maxWidth);
  const userWidth = normalizeSize((style as any)?.width);

  const merged = { ...floatingStyle, ...(style ?? {}) } as React.CSSProperties;

  if (userHeight) {
    // Prioridade para height fixo
    if (floatingMaxHeight) {
      merged.height = `min(${userHeight}, ${floatingMaxHeight})`;
    } else {
      merged.height = userHeight;
    }
    if (!merged.overflowY) merged.overflowY = "auto";
  } else if (userMaxHeight) {
    // Prioridade para maxHeight do usuário
    if (floatingMaxHeight) {
      merged.maxHeight = `min(${userMaxHeight}, ${floatingMaxHeight})`;
    } else {
      merged.maxHeight = userMaxHeight;
    }
    if (!merged.overflowY) merged.overflowY = "auto";
  } else if (floatingMaxHeight) {
    // Apenas o disponível calculado
    merged.maxHeight = floatingMaxHeight;
    if (!merged.overflowY) merged.overflowY = "auto";
  }

  if (userWidth) {
    // Prioridade para width fixo
    if (floatingMaxWidth) {
      merged.width = `min(${userWidth}, ${floatingMaxWidth})`;
    } else {
      merged.width = userWidth;
    }
  } else if (userMaxWidth) {
    // Prioridade para maxWidth do usuário
    if (floatingMaxWidth) {
      merged.maxWidth = `min(${userMaxWidth}, ${floatingMaxWidth})`;
    } else {
      merged.maxWidth = userMaxWidth;
    }
    // Para comportamento mobile: width 100% até o maxWidth
    if (!merged.width) {
      merged.width = "100%";
    }
  } else if (floatingMaxWidth) {
    // Apenas o disponível calculado - aplicar como maxWidth
    merged.maxWidth = floatingMaxWidth;
  }

  // Garantir overflow horizontal quando necessário
  if (userWidth || userMaxWidth || floatingMaxWidth) {
    if (!merged.overflowX) merged.overflowX = "auto";
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={setFloatingRef}
          className={`${styles.popoverContainer} ${className ?? ""}`}
          style={merged}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={animation as Variants}
          {...(motionProps as MotionProps)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default BasePopover;