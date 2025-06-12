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
  progressBarColor,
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
      {children}
      <div
        className={styles.progressBar}
        style={{
          backgroundColor: progressBarColor ?? "black",
          width: `${progress}%`,
        }}
      />
    </div>
  );
};

export default BaseToast;
