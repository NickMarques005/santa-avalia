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
  maxHeight,
  overflowEnabled = true,
  ...motionProps
}) => {
  const { setFloatingRef, floatingStyle, dimensions } = useBasePopoverBehavior({
    isOpen,
    onClose,
    triggerRef,
    placement,
    autoPosition,
    maxWidth,
    maxHeight,
  });

  if (typeof document === "undefined") return null;

  const merged: React.CSSProperties = {
    ...floatingStyle,
    overflow: "hidden",
  };

  const handleOverflow = (overflow: boolean) => {
    if (overflow) merged.overflowY = "auto";
    else merged.overflow = "hidden";
  };

  // Height explícito via style
  if (style?.height !== undefined) {
    const heightValue =
      typeof style.height === "number" ? `${style.height}px` : style.height;
    merged.height = dimensions.maxHeight
      ? `min(${heightValue}, ${dimensions.maxHeight}px)`
      : heightValue;
    handleOverflow(overflowEnabled);

    // MaxHeight via style — já resolvido pelo hook, style só afina mais
  } else if (style?.maxHeight !== undefined) {
    const maxHeightValue =
      typeof style.maxHeight === "number"
        ? `${style.maxHeight}px`
        : style.maxHeight;
    merged.maxHeight = dimensions.maxHeight
      ? `min(${maxHeightValue}, ${dimensions.maxHeight}px)`
      : maxHeightValue;
    handleOverflow(overflowEnabled);
  } else if (dimensions.maxHeight) {
    merged.maxHeight = `${dimensions.maxHeight}px`;
    handleOverflow(overflowEnabled);
  }

  // Width
  if (style?.width !== undefined) {
    const widthValue =
      typeof style.width === "number" ? `${style.width}px` : style.width;
    merged.width = dimensions.maxWidth
      ? `min(${widthValue}, ${dimensions.maxWidth}px)`
      : widthValue;
  } else if (style?.maxWidth !== undefined) {
    const maxWidthValue =
      typeof style.maxWidth === "number"
        ? `${style.maxWidth}px`
        : style.maxWidth;
    merged.maxWidth = dimensions.maxWidth
      ? `min(${maxWidthValue}, ${dimensions.maxWidth}px)`
      : maxWidthValue;
    merged.width = "100%";
  } else if (maxWidth !== undefined) {
    merged.width = "100%";
  } else {
    merged.width = "fit-content";
    merged.minWidth = "100px";
    if (dimensions.maxWidth) {
      merged.maxWidth = `${dimensions.maxWidth}px`;
    }
  }

  if (style) {
    const omitKeys = new Set(["height", "maxHeight", "width", "maxWidth"]);
    const otherStyles = Object.fromEntries(
      Object.entries(style).filter(([key]) => !omitKeys.has(key)),
    );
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
    document.body,
  );
};

export default BasePopover;
