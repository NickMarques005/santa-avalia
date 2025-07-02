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
  revealColor = "#e03b3b", // cor de fallback padrão
}) => {
  const { progress } = useProgressBarToast();

  return (
    <div
      className={clsx(styles.toastContainer, {
        [styles.hide]: !visible,
      })}
      onClick={() => {
        toast.dismiss(toastId);
        onDismiss?.();
      }}
      role="alert"
      aria-live="assertive"
    >
      {/* Overlay animado */}
      <motion.div
        className={styles.revealOverlay}
        initial={{ width: "0%" }}
        animate={{ width: `${progress}%` }}
        transition={{ ease: "linear", duration: 0.1 }}
        style={{
          background: `linear-gradient(to left, ${revealColor}, #ff5f6d)`,
        }}
      />

      <div className={styles.contentLayer}>
        {/* Clone do filho para passar o progresso, se necessário */}
        {React.isValidElement(children) &&
          React.cloneElement(children as React.ReactElement<{ progress: number }>, {
            progress,
          })}
      </div>
    </div>
  );
};

export default BaseToast;
