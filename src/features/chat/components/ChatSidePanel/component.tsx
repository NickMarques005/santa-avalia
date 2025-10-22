import React from "react";
import { createPortal } from "react-dom";
import { Rnd } from "react-rnd";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./ChatSidePanel.module.scss";
import ChatViewNavigation from "../ChatConversation/navigation/ChatViewNavigation";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useChatPanelState } from "./hooks/useChatPanelState";
import { useChatPanelLifecycle } from "./hooks/useChatPanelLifecycle";
import { ChatSidePanelProps } from "./types";

const ChatSidePanel: React.FC<ChatSidePanelProps> = ({
  isOpen,
  onClose,
  initialWidth,
  minWidth,
  maxWidth,
  initialHeight,
  minHeight,
  maxHeight,
  storageKey,
}) => {
  const { isLaptopDown } = useResponsive();
  const { mounted } = useChatPanelLifecycle(isOpen, onClose);

  const state = useChatPanelState({
    initialWidth,
    minWidth,
    maxWidth,
    initialHeight,
    minHeight,
    maxHeight,
    storageKey,
    forceFloatingOnSmall: true,
    isSmallScreen: isLaptopDown,
  });

  const {
    mode,
    width,
    height,
    x,
    y,
    enableDragging,
    enableResizing,
    onResizeStop,
    onDragStop,
    toggleMode,
    resetWidth,
  } = state;

  if (!mounted) return null;

  // overlay for small screens
  if (isLaptopDown) {
    return createPortal(
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.overlayRoot}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={styles.backdrop}
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.36 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className={styles.overlayPanel}
              role="dialog"
              aria-modal="true"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className={styles.header}>
                <div className={styles.headerLeft}>
                  <button className={styles.iconButton} onClick={onClose} aria-label="Fechar chat">
                    ✕
                  </button>
                </div>
                <div className={styles.headerTitle}>Chat</div>
                <div className={styles.headerRight}>
                  <button className={styles.iconButton} onClick={() => { /* switch to floating if wanted */ }} aria-label="Abrir flutuante">
                    ⤢
                  </button>
                </div>
              </div>

              <div className={styles.body}>
                <ChatViewNavigation />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    );
  }

  // desktop/tablet: portal + Rnd with animations
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.portalRoot}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.14 }}
        >
          <Rnd
            size={{ width, height }}
            position={{ x, y }}
            onDragStop={enableDragging ? (_, d) => onDragStop({ x: d.x, y: d.y }) : undefined}
            onResizeStop={(_, __, ref, ___, position) => onResizeStop(ref as HTMLElement, position )}
            enableResizing={enableResizing}
            disableDragging={!enableDragging}
            minWidth={minWidth}
            maxWidth={maxWidth}
            minHeight={minHeight}
            maxHeight={maxHeight}
            bounds="window"
            className={`${styles.rndWrapper} ${mode === "docked" ? styles.docked : styles.floating}`}
            style={{
              height: mode === "docked" ? `calc(100vh - ${12 * 2}px)` : undefined,
            }}
          >
            <motion.div
              className={styles.panel}
              role="dialog"
              aria-label="Chat side panel"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ type: "tween", duration: 0.18 }}
            >
              <div className={styles.header}>
                <div className={styles.headerLeft}>
                  <button
                    className={styles.iconButton}
                    onClick={toggleMode}
                    title={mode === "docked" ? "Undock (floating)" : "Dock to right"}
                    aria-label="Toggle dock"
                  >
                    {mode === "docked" ? "⤢" : "⤡"}
                  </button>
                </div>

                <div className={styles.headerTitle}>Chat</div>

                <div className={styles.headerRight}>
                  <button
                    className={styles.iconButton}
                    onClick={() => { resetWidth(); }}
                    title="Reset width"
                  >
                    ↺
                  </button>
                  <button className={styles.iconButton} onClick={onClose} aria-label="Fechar chat">
                    ✕
                  </button>
                </div>
              </div>

              <div className={styles.body}>
                <ChatViewNavigation />
              </div>

              {mode === "docked" && <div className={styles.dockLeftHandle} aria-hidden />}
            </motion.div>
          </Rnd>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ChatSidePanel;