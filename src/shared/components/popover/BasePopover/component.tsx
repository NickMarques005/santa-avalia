import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, MotionProps, Variants } from "framer-motion";
import styles from "./BasePopover.module.scss";
import { BasePopoverProps, DEFAULT_POPOVER_PLACEMENT } from "./types";
import { useBasePopoverBehavior } from "./hooks/useBasePopoverBehavior";
import { dropIn } from "../popoverAnimations";

type Props = BasePopoverProps & MotionProps;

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
  maxWidth,
  ...motionProps
}) => {
  const { setFloatingRef, floatingStyle, dimensions } = useBasePopoverBehavior({
    isOpen,
    onClose,
    triggerRef,
    placement,
    autoPosition,
    maxWidth,
  });

  if (typeof document === "undefined") return null;

  const merged: React.CSSProperties = {
    ...floatingStyle,
  };

  // style tem prioridade sobre tudo
  if (style?.height !== undefined) {
    const heightValue = typeof style.height === "number" ? `${style.height}px` : style.height;
    if (dimensions.maxHeight) {
      merged.height = `min(${heightValue}, ${dimensions.maxHeight}px)`;
    } else {
      merged.height = heightValue;
    }
    merged.overflowY = "auto";
  } else if (style?.maxHeight !== undefined) {
    const maxHeightValue = typeof style.maxHeight === "number" ? `${style.maxHeight}px` : style.maxHeight;
    if (dimensions.maxHeight) {
      merged.maxHeight = `min(${maxHeightValue}, ${dimensions.maxHeight}px)`;
    } else {
      merged.maxHeight = maxHeightValue;
    }
    merged.overflowY = "auto";
  } else if (dimensions.maxHeight) {
    merged.maxHeight = `${dimensions.maxHeight}px`;
    merged.overflowY = "auto";
  }

  // style tem prioridade absoluta sobre prop maxWidth
  if (style?.width !== undefined) {
    // Width fixo do style
    const widthValue = typeof style.width === "number" ? `${style.width}px` : style.width;
    if (dimensions.maxWidth) {
      merged.width = `min(${widthValue}, ${dimensions.maxWidth}px)`;
    } else {
      merged.width = widthValue;
    }
  } else if (style?.maxWidth !== undefined) {
    const maxWidthValue = typeof style.maxWidth === "number" ? `${style.maxWidth}px` : style.maxWidth;
    if (dimensions.maxWidth) {
      merged.maxWidth = `min(${maxWidthValue}, ${dimensions.maxWidth}px)`;
    } else {
      merged.maxWidth = maxWidthValue;
    }
    merged.width = "100%";
  } else if (maxWidth !== undefined) {
    merged.width = "100%";
  } else {
    // Sem maxWidth: usa largura do conteúdo (fit-content)
    // mas respeitando o maxWidth da viewport
    merged.width = "fit-content";
    merged.minWidth = "100px"; // Largura mínima
    if (dimensions.maxWidth) {
      merged.maxWidth = `${dimensions.maxWidth}px`;
    }
  }

  if (style) {
    const { height, maxHeight, width, maxWidth: _maxWidth, ...otherStyles } = style;
    Object.assign(merged, otherStyles);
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