import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./DropBackground.module.scss";
import { DropBackgroundProps } from "./types";

// Extraído de BuilderDropBackground (form-builder) — já era quase 100%
// genérico; troca as classes de tema globais (theme-drop-bg/theme-drop-pulse)
// por uma CSS var configurável via prop `color`, e aceita `children`
// opcional (ex: uma mensagem de dica sobre o fundo animado).
const DropBackground: React.FC<DropBackgroundProps> = ({
  size = "default",
  minHeight,
  color,
  className,
  children,
}) => {
  return (
    <motion.div
      className={clsx(styles.dropBackground, size === "large" && styles.large, className)}
      style={{
        minHeight,
        ...(color ? { "--drop-bg-color": color } : {}),
      } as React.CSSProperties}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className={styles.backgroundPattern} />
      <div className={styles.pulseEffect} />
      {children && <div className={styles.content}>{children}</div>}
    </motion.div>
  );
};

export default DropBackground;
