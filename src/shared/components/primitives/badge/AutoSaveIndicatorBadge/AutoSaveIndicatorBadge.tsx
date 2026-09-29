import React from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { LuLoader, LuCheck, LuCircleAlert } from "react-icons/lu";
import styles from "./AutoSaveIndicatorBadge.module.scss";
import { AutoSaveIndicatorBadgeProps } from "./types";
const AutoSaveIndicatorBadge: React.FC<AutoSaveIndicatorBadgeProps> = ({
  status,
  lastSavedAt,
  className,
  showTimestamp = true,
  compact = false
}) => {
  // Não mostra nada quando idle
  if (status === "idle") {
    return null;
  }
  const getStatusConfig = () => {
    switch (status) {
      case "saving":
        return {
          icon: LuLoader,
          text: "Salvando",
          color: "#6b7280",
          spinning: true
        };
      case "saved":
        return {
          icon: LuCheck,
          text: "Salvo",
          color: "#22c55e",
          spinning: false
        };
      case "error":
        return {
          icon: LuCircleAlert,
          text: "Erro ao salvar",
          color: "#ef4444",
          spinning: false
        };
      default:
        return null;
    }
  };
  const config = getStatusConfig();
  if (!config) return null;
  return <AnimatePresence mode="wait">
      <motion.div key={status} className={clsx(styles.indicator, compact && styles.compact, className)} initial={{
      opacity: 0,
      scale: 0.9
    }} animate={{
      opacity: 1,
      scale: 1
    }} exit={{
      opacity: 0,
      scale: 0.9
    }} transition={{
      duration: 0.2
    }}>
        <div className={clsx(styles.iconWrapper, config.spinning && styles.spinning)} style={{
        color: config.color
      }}>
          {config.icon && <config.icon size={14} color="currentColor" />}
        </div>

        <div className={styles.textContent}>
          <span className={styles.statusText} style={{
          color: config.color
        }}>
            {config.text}
          </span>

          {showTimestamp && lastSavedAt && status === "saved" && !compact && <span className={styles.timestamp}>
              {lastSavedAt}
            </span>}
        </div>
      </motion.div>
    </AnimatePresence>;
};
export default AutoSaveIndicatorBadge;