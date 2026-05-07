import React from "react";
import clsx from "clsx";
import styles from "./BaseLoaderScreen.module.scss";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import { BaseLoaderScreenProps } from "./types";
import GenericProgressBar from "../../progress-bar/GenericProgressBar";

const BaseLoaderScreen: React.FC<BaseLoaderScreenProps> = ({
  message,
  preventInteraction = true,
  progress,
  showProgress = false,
  progressConfig,
  children,
  className,
}) => {
  return (
    <div
      className={clsx(
        styles.loadingScreen,
        preventInteraction && styles.preventInteraction,
        className
      )}
      role="dialog"
      aria-modal="true"
      aria-label={message || "Carregando"}
    >
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.iconWrapper}>
          {children || <BaseLoader size={60} />}
        </div>

        <div className={styles.messageContainer}>
          {message && (
            <div className={styles.messageWrapper}>
              <p className={styles.message}>
                {message}
                <span className={styles.dots}>
                  <span className={styles.dot}>.</span>
                  <span className={styles.dot}>.</span>
                  <span className={styles.dot}>.</span>
                </span>
              </p>
            </div>
          )}

          {showProgress && progress !== undefined && (
            <div className={styles.progressWrapper}>
              <GenericProgressBar
                progress={progress}
                height={6}
                showLabel={false}
                animated={progressConfig?.animated ?? true}
                fillClassName={clsx(styles.customProgressFill, styles.customAnimated)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BaseLoaderScreen;