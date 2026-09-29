import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./ToolboxDropPlaceholder.module.scss";
import { ToolboxDropPlaceholderProps } from "./types";
import { LuPlus } from "react-icons/lu";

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
      style={{ height }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        opacity: { duration: 0.15, ease: "easeOut" },
        scale: { duration: 0.15, ease: "easeOut" },
      }}
      className={clsx(styles.placeholder, "theme-drop-bg")}
      data-drop-placeholder="toolbox"
    >
      <div className={styles.border} />
      <div className={styles.content}>
        <div className={clsx(styles.icon, "theme-primary-bg")}>
          <LuPlus />
        </div>
        <div className={styles.label}>{label}</div>
      </div>
    </motion.div>
  );
};

export default ToolboxDropPlaceholder;
