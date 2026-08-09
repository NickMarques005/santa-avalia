import React, { useMemo } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import styles from "./BaseFloatingPanel.module.scss";
import { BaseFloatingPanelProps } from "./types";
import { DropdownLayerProvider } from "@/app/contexts/local/ui/DropdownLayerContext";
import { useEscapeKey } from "@/shared/hooks/ui/key/useEscapeKey";

const toCssValue = (v?: string | number) =>
  typeof v === "number" ? `${v}px` : v;

const BaseFloatingPanel: React.FC<BaseFloatingPanelProps> = ({
  isOpen,
  onClose,
  onExited,
  children,
  size = "md",
  hasOverlay = true,
  overlayDismissible = true,
  className,
  contentClassName,
  overlayClassName,
  stopPropagation = true,
  height,
  maxHeight,
  minHeight,
}) => {
  useEscapeKey(isOpen && overlayDismissible, onClose);

  const wrapperStyle = useMemo<React.CSSProperties>(() => {
    const s: React.CSSProperties = {};
    if (height) s.height = toCssValue(height);
    if (maxHeight) s.maxHeight = toCssValue(maxHeight);
    if (minHeight) s.minHeight = toCssValue(minHeight);
    return s;
  }, [height, maxHeight, minHeight]);

  const handleOverlayClick = () => {
    if (overlayDismissible && onClose) onClose();
  };

  return createPortal(
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        if (typeof onExited === "function") onExited();
      }}
    >
      {isOpen && (
        <motion.div
          key="fp-container"
          className={styles.container}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {hasOverlay && (
            <motion.div
              className={clsx(
                styles.overlay,
                overlayClassName,
                !overlayDismissible && styles.overlayNonDismissible,
              )}
              role={"overlay"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.18 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={handleOverlayClick}
              style={{ cursor: overlayDismissible ? "pointer" : "default" }}
            />
          )}
          <motion.div
            className={clsx(styles.wrapper, styles[size], className)}
            style={wrapperStyle}
            initial={{ opacity: 0, y: 8, scale: 0.995 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.995 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (stopPropagation) e.stopPropagation();
            }}
          >
            <div className={clsx(styles.content, contentClassName)}>
              <DropdownLayerProvider zIndex={610}>
                {children}
              </DropdownLayerProvider>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default BaseFloatingPanel;
