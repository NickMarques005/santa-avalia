import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import styles from "./AnimatedSidebarWrapper.module.scss";
import { AnimatedSidebarWrapperProps } from "./types";
import { useSidebarAnimations } from "./hooks/useSidebarAnimations";
import { OverlayLayerProvider } from "@/app/contexts/local/ui/OverlayLayerContext";
import { Z_INDEX } from "@/shared/styles/utils/z-index";

// Dropdowns/popovers dentro do drawer precisam ficar acima dele (sidebar = 410)
const SIDEBAR_DROPDOWN_Z_INDEX = Z_INDEX.sidebar + 10;

const AnimatedSidebarWrapper: React.FC<AnimatedSidebarWrapperProps> = ({
  isOpen,
  onClose,
  children,
  position = "left",
  animationType = "slide-fade-left",
  width = "280px",
  height = "60vh",
  showOverlay = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  lockScroll = true,
  className = "",
  slideDistance = 320,
  ariaLabel = "Sidebar",
}) => {
  const { backdropVariants, sidebarVariants } = useSidebarAnimations({
    animationType,
    position,
    slideDistance,
  });

  useEffect(() => {
    if (!isOpen || !lockScroll) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen, lockScroll]);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, closeOnEscape, onClose]);

  const handleOverlayClick = () => {
    if (closeOnOverlayClick) onClose();
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay} role="dialog" aria-modal="true">
          {/* Backdrop */}
          {showOverlay && (
            <motion.div
              className={styles.backdrop}
              onClick={handleOverlayClick}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={backdropVariants}
              aria-hidden="true"
            />
          )}

          {/* Sidebar drawer */}
          <motion.aside
            className={`${styles.sidebarWrap} ${styles[position]} ${className}`}
            style={{
              width: position === "bottom" ? "100%" : width,
              height: position === "bottom" ? height : "100%",
            }}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={sidebarVariants}
          >
            <OverlayLayerProvider zIndex={SIDEBAR_DROPDOWN_Z_INDEX}>
              {children}
            </OverlayLayerProvider>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default AnimatedSidebarWrapper;
