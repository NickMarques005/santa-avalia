import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  Transition,
  MotionStyle,
} from "framer-motion";
import clsx from "clsx";
import { createPortal } from "react-dom";
import { DefaultDrawerProps, DrawerVariant } from "./types";
import styles from "./DefaultDrawer.module.scss";
import useSwipeToClose from "@/shared/hooks/ui/useSwipeToClose";
import { overlayVariants } from "./constants/animations";
import { useDrawerAnimation } from "./hooks/useDrawerAnimation";
import { useDrawerBehavior } from "./hooks/useDrawerBehavior";

export default function DefaultDrawer({
  open,
  onClose,
  side = "left",
  width = "320px",
  children,
  ariaLabel = "Menu de navegação",
  variant = "dark",
  rounded = false,
  roundedSize,
  compensateScrollbar = true,
  showDragHandle,
  draggable = true,
}: DefaultDrawerProps & { variant?: DrawerVariant }) {
  const { trapFocus, drawerVariants } = useDrawerAnimation();
  const { containerRef } = useDrawerBehavior({ trapFocus, open, onClose });

  const {
    drag,
    dragConstraints,
    dragElastic,
    motionValue,
    handleDrag,
    handleDragEnd,
  } = useSwipeToClose({
    side,
    containerRef,
    onClose,
    enabled: draggable,
    threshold: 120,
    velocityThreshold: 850,
    spring: { stiffness: 260, damping: 30 },
  });

  const drawerTransition: Transition = {
    type: "spring",
    stiffness: 210,
    damping: 28,
  };

  const computeRadiusStyle = () => {
    const res: React.CSSProperties = {};
    const radiusVal =
      typeof rounded === "string"
        ? rounded
        : rounded
          ? (roundedSize ?? "1rem")
          : undefined;
    if (!radiusVal) return res;

    if (side === "bottom") {
      res.borderTopLeftRadius = radiusVal;
      res.borderTopRightRadius = radiusVal;
    } else if (side === "left") {
      res.borderTopRightRadius = radiusVal;
    } else if (side === "right") {
      res.borderTopLeftRadius = radiusVal;
    }
    return res;
  };

  const [bindMotion, setBindMotion] = useState(false);

  useEffect(() => {
    if (!open) {
      setBindMotion(false);
      return;
    }
    motionValue.set(0);
    setBindMotion(false);
  }, [open, motionValue]);

  const DragHandle = () => (
    <div
      className={clsx(styles.dragHandle, {
        [styles.handleBottom]: side === "bottom",
        [styles.handleLeft]: side === "left",
        [styles.handleRight]: side === "right",
      })}
      aria-hidden
    >
      <div className={styles.handlePill} />
    </div>
  );

  if (typeof document === "undefined") return null;

  const motionStyle: MotionStyle = bindMotion
    ? drag === "x"
      ? ({ x: motionValue } as MotionStyle)
      : ({ y: motionValue } as MotionStyle)
    : ({} as MotionStyle);

  const combinedStyle = {
    ...motionStyle,
    ...computeRadiusStyle(),
    top: side === "bottom" ? "auto" : 0,
    bottom: side === "bottom" ? 0 : "auto",
    left: side === "left" ? 0 : side === "right" ? "auto" : 0,
    right:
      side === "right"
        ? compensateScrollbar
          ? "var(--default-scrollbar-width, 0px)"
          : 0
        : side === "left"
          ? "auto"
          : 0,
    // min() com 100% impede o drawer de estourar a largura disponível em
    // telas menores — mesma regra que o FloatingPanel já aplica via
    // width:100%/max-width (ver BaseFloatingPanel.module.scss).
    width: side === "bottom" ? "100%" : `min(${width}, 100%)`,
    height: side === "bottom" ? "auto" : "100%",
    maxHeight: side === "bottom" ? "80vh" : undefined,
    overflow: "auto",
  } as MotionStyle & React.CSSProperties;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={clsx(
              styles.drawerOverlay,
              variant ? styles[`${variant}Overlay`] : null,
            )}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
            onClick={onClose}
            aria-hidden
            style={{ willChange: "opacity", transform: "translateZ(0)" }}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            ref={containerRef}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={drawerVariants(side)}
            transition={drawerTransition}
            drag={draggable ? drag : false}
            dragDirectionLock={true}
            dragConstraints={dragConstraints}
            dragElastic={dragElastic}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            onAnimationComplete={(definition) => {
              if (definition === "visible") {
                setBindMotion(true);
              }
            }}
            style={combinedStyle}
            className={clsx(
              styles.drawerContainer,
              variant ? styles[variant] : null,
            )}
          >
            {showDragHandle && <DragHandle />}
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
