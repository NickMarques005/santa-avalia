import { motion } from "framer-motion";
import React from "react";
import { BaseToastProps } from "./types";
import styles from "./BaseToast.module.scss";
import clsx from "clsx";
import { toast } from "react-hot-toast";
import { useProgressBarToast } from "./hooks/useProgressBarToast";

const TOAST_DURATION = 5000;

const BaseToast: React.FC<BaseToastProps> = ({
  toastId,
  visible,
  onDismiss,
  children,
  progressColor = "#ef4444",
  borderColor,
  containerClassName,
  dismissOnClick = false,
  width,
  maxWidth,
  persistent = false,
}) => {
  const { progress, pause, resume } = useProgressBarToast({
    toastId,
    duration: persistent ? Infinity : TOAST_DURATION,
  });

  const handleDismiss = () => {
    toast.dismiss(toastId);
    onDismiss?.();
  };

  // Clique no corpo do toast só dispensa se dismissOnClick for explicitamente
  // habilitado pelo consumidor — caso contrário o conteúdo é apenas leitura
  const handleContentClick = dismissOnClick ? handleDismiss : undefined;

  return (
    <motion.div
      className={clsx(styles.toastContainer, containerClassName, { [styles.hide]: !visible })}
      onMouseEnter={pause}
      onMouseLeave={resume}
      role="alert"
      aria-live="assertive"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      style={{
        borderColor: borderColor ?? undefined,
        ...(width ? { width } : {}),
        ...(maxWidth !== undefined
          ? ({
              "--toast-max-width":
                typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
            } as React.CSSProperties)
          : {}),
      }}
    >
      <div
        className={styles.contentLayer}
        onClick={handleContentClick}
        style={{ cursor: dismissOnClick ? "pointer" : "default" }}
      >
        {children}
      </div>

      {!persistent && (
        <div className={styles.progressBarTrack}>
          <div
            className={styles.progressBar}
            style={{
              width: `${progress}%`,
              background: progressColor,
            }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default BaseToast;
