import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./BaseSidePanel.module.scss";
import { useBaseSidePanelBehavior } from "./hooks/useBaseSidePanelBehavior";

interface BaseSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
  side?: "left" | "right";
  children: React.ReactNode;
  width?: number;
  closeOnOutsideClick?: boolean;
}

const BaseSidePanel: React.FC<BaseSidePanelProps> = ({
  isOpen,
  onClose,
  triggerRef,
  side = "right",
  children,
  width = 400,
  closeOnOutsideClick,
}) => {
  const { sidePanelRef } = useBaseSidePanelBehavior({
    isOpen,
    onClose,
    triggerRef,
    closeOnOutsideClick,
  });

  const transitionSettings = { type: "tween", duration: 0.4, ease: [0.4, 0, 0.2, 1] };


  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          className={`${styles.sidePanelWrapper} ${styles[side]}`}
          animate={{ width }}
          initial={{ width: 0 }}
          exit={{ width: 0 }}
          transition={transitionSettings}
        >
          <motion.aside
            ref={sidePanelRef}
            className={styles.sidePanel}
            style={{ width }}
            initial={{ x: side === "right" ? width : -width }}
            animate={{ x: 0 }}
            exit={{ x: side === "right" ? width : -width }}
            transition={transitionSettings}
          >
            <div className={styles.panelContent}>
              {children}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BaseSidePanel;