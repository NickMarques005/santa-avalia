import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import styles from "./ResponseValidationInlineContainer.module.scss";
import { ResponseValidationInlineContainerProps } from "./types";
import { LuCircleAlert } from "react-icons/lu";

const ResponseValidationInlineContainer: React.FC<
  ResponseValidationInlineContainerProps
> = ({ error, className }) => {
  if (!error) return null;
  return (
    <motion.div
      className={clsx(styles.container, className)}
      initial={{
        opacity: 0,
        y: -4,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -4,
      }}
      transition={{
        duration: 0.18,
        ease: "easeOut",
      }}
      role="alert"
      aria-live="polite"
    >
      <LuCircleAlert size={14} className={styles.icon} color="currentColor" />
      <span className={styles.message}>{error}</span>
    </motion.div>
  );
};

export default ResponseValidationInlineContainer;
