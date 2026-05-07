import { motion } from "framer-motion";
import React from "react";
import { BaseToastProps } from "./types";
import styles from "./BaseToast.module.scss";
import clsx from "clsx";
import { toast } from "react-hot-toast";
import { useProgressBarToast } from "./hooks/useProgressBarToast";

const BaseToast: React.FC<BaseToastProps> = ({
  toastId,
  visible,
  onDismiss,
  children,
  progressColor = "#e03b3b",
  borderColor,
}) => {
  const { progress } = useProgressBarToast();

  return (
    <motion.div
      className={clsx(styles.toastContainer, {
        [styles.hide]: !visible,
      })}
      onClick={() => {
        toast.dismiss(toastId);
        onDismiss?.();
      }}
      role="alert"
      aria-live="assertive"
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        border: borderColor ? `2px solid ${borderColor}` : undefined
      }}
    >
      <div className={styles.contentLayer}>
        {React.isValidElement(children) &&
          React.cloneElement(children as React.ReactElement<{ progress: number }>, {
            progress,
          })}
      </div>

      <div className={styles.progressBarContainer}>
        <motion.div
          className={styles.progressBar}
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "linear", duration: 0.1 }}
          style={{ background: progressColor }}
        />
      </div>
    </motion.div>
  );
};

export default BaseToast;
