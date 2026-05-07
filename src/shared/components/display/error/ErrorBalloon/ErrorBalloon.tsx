import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./ErrorBalloon.module.scss";
import { ErrorMessageColor, ErrorMessagePosition } from "@/shared/types/components/error.types";

interface ErrorBalloonProps {
  anchorRef: React.RefObject<HTMLElement | null>;
  message: string | undefined;
  color?: ErrorMessageColor;
  position?: ErrorMessagePosition;
}

const ErrorBalloon = ({
  anchorRef,
  message,
  color = "default",
  position = "right",
}: ErrorBalloonProps) => {
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const updateCoords = () => {
    if (!anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setCoords({
      top: rect.top + rect.height / 2,
      left: position === "right" ? rect.right + 10 : rect.left - 10,
    });
  };

  useLayoutEffect(() => {
    if (!message) return;
    updateCoords();
  }, [message, position]);

  useEffect(() => {
    if (!message || !anchorRef.current) return;

    const observer = new ResizeObserver(updateCoords);
    observer.observe(anchorRef.current);
    window.addEventListener("scroll", updateCoords, true);
    window.addEventListener("resize", updateCoords);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateCoords, true);
      window.removeEventListener("resize", updateCoords);
    };
  }, [message, position]);

  return createPortal(
    <AnimatePresence>
      {message && (
        <motion.div
          className={clsx(styles.errorBalloon, styles[color], styles[position])}
          style={{
            position: "fixed",
            top: coords.top,
            ...(position === "right"
              ? { left: coords.left }
              : { right: `calc(100vw - ${coords.left}px)` }),
            transform: "translateY(-50%)",
            zIndex: 1000,
          }}
          initial={{ opacity: 0, scale: 0.8, x: position === "right" ? 10 : -10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: position === "right" ? 10 : -10 }}
          transition={{ duration: 0.2 }}
        >
          <span className={styles.balloonText}>{message}</span>
          <span className={clsx(styles.balloonArrow, styles[position])} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ErrorBalloon;