import React, { useState } from "react";
import { motion } from "framer-motion";
import styles from "./ToolboxItemMobile.module.scss";
import { ToolboxItemMobileProps } from "./types";
import { LuPlus } from "react-icons/lu";

const ToolboxItemMobile: React.FC<ToolboxItemMobileProps> = ({
  label,
  icon: Icon,
  onAdd,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  // onTouchEnd só cuida do feedback visual - o próprio onAdd fica a cargo
  // do onClick (o toque dispara um click sintético em seguida). Chamar
  // onAdd() nos dois handlers duplicava a adição do campo em touch devices.
  const handleTouchStart = () => {
    setIsPressed(true);
  };

  const handleTouchEnd = () => {
    setIsPressed(false);
  };

  const handleClick = () => {
    onAdd();
  };

  return (
    <motion.button
      className={styles.item}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      whileTap={{
        scale: 0.95,
      }}
      animate={
        isPressed
          ? {
              scale: 0.95,
            }
          : {
              scale: 1,
            }
      }
    >
      <div className={styles.iconWrapper}>
        {Icon && <Icon size={24} color="currentColor" />}
      </div>
      <span className={styles.label}>{label}</span>
      <div className={styles.addIcon}>
        <LuPlus size={14} color="currentColor" />
      </div>
    </motion.button>
  );
};
export default ToolboxItemMobile;
