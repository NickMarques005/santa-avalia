import React, { useRef, useState } from "react";
import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CustomBalloonProps } from "./types";
import styles from "./CustomBalloon.module.scss";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useFloatingPosition } from "@/shared/hooks/ui/useFloatingPosition";
import clsx from "clsx";

const CustomBalloon: React.FC<CustomBalloonProps> = ({
  triggerButton,
  children,
  placement = "bottom-end",
  offsetDistance = 8,
  maxWidth = 350,
  variant = "light",
  ariaLabel = "Informação",
  className,
  balloonClassName,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const balloonRef = useRef<HTMLDivElement>(null);

  const { x, y, strategy, refs } = useFloatingPosition({
    triggerRef,
    placement,
    offsetDistance,
    autoPosition: true,
  });

  useClickOutsideComponent({
    componentRef: balloonRef,
    triggerRef,
    onClickOutside: () => {
      setIsOpen(false);
      onOpenChange?.(false);
    },
  });

  const handleToggle = () => {
    setIsOpen((prev) => {
      const newState = !prev;
      onOpenChange?.(newState);
      return newState;
    });
  };

  return (
    <div className={clsx(styles.container, className)}>
      <div
        ref={triggerRef}
        onClick={handleToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={ariaLabel}
      >
        {triggerButton}
      </div>

      {ReactDOM.createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={(node) => {
                balloonRef.current = node;
                refs.setFloating(node);
              }}
              className={clsx(styles.balloon, styles[`balloon_${variant}`], balloonClassName)}
              style={{
                position: strategy,
                top: y ?? 0,
                left: x ?? 0,
                maxWidth,
              }}
              initial={{ opacity: 0, scale: 0.92, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -8 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              role="dialog"
              aria-label={ariaLabel}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default CustomBalloon;