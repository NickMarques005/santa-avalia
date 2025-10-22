import { JSX } from "react";
import { motion } from "framer-motion";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./MenuPopover.module.scss";
import { MenuPopoverProps } from "./types";
import BasePopover from "../BasePopover";
import { itemAnimation } from "./constants/animations";

const MenuPopover = <TKey,>({
  isOpen,
  onClose,
  options,
  onOptionClick,
  style,
  triggerRef
}: MenuPopoverProps<TKey>): JSX.Element => {
  return (
    <BasePopover triggerRef={triggerRef} isOpen={isOpen} onClose={onClose} style={style}>
      <div className={styles.menuContainer}>
        {options.map((option, index) => (
          <motion.button
            key={index}
            onClick={() => onOptionClick(option.key)}
            className={styles.optionButton}
            variants={itemAnimation}
          >
            <BaseIcon name={option.icon} size={16} color={"currentColor"}  />
            <span>{option.name}</span>
          </motion.button>
        ))}
      </div>
    </BasePopover>
  );
};

export default MenuPopover;
