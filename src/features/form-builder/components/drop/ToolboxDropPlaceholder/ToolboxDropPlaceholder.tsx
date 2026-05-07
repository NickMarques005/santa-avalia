import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./ToolboxDropPlaceholder.module.scss";
import { ToolboxDropPlaceholderProps } from "./types";

/**
 * Placeholder visual que aparece durante drag de toolbox items
 * Indica onde o novo item será inserido
 */
const ToolboxDropPlaceholder: React.FC<ToolboxDropPlaceholderProps> = ({
  height = 200,
  label = "Solte aqui para adicionar",
}) => {
  return (
    <motion.div
      layout="position"
      initial={{
        opacity: 0,
        height: 0,
        marginTop: 0,
        marginBottom: 0,
        scale: 0.95,
      }}
      animate={{
        opacity: 1,
        height,
        marginTop: 8,
        marginBottom: 8,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        height: 0,
        marginTop: 0,
        marginBottom: 0,
        scale: 0.95,
      }}
      transition={{
        layout: {
          type: "spring",
          stiffness: 400,
          damping: 30,
          mass: 0.8,
        },
        opacity: {
          duration: 0.2,
          ease: "easeOut",
        },
        height: {
          duration: 0.25,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
        marginTop: {
          duration: 0.25,
          ease: "easeOut",
        },
        marginBottom: {
          duration: 0.25,
          ease: "easeOut",
        },
        scale: {
          duration: 0.2,
          ease: [0.34, 1.56, 0.64, 1],
        },
      }}
      className={clsx(styles.placeholder, "theme-drop-bg")}
      data-drop-placeholder="toolbox"
    >
      <div className={styles.border} />
      <div className={styles.content}>
        <div className={styles.icon}>+</div>
        <div className={styles.label}>{label}</div>
      </div>
    </motion.div>
  );
};

export default ToolboxDropPlaceholder;
