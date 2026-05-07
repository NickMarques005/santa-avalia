import { JSX } from "react";
import { motion } from "framer-motion";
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
  triggerRef,
  userRole
}: MenuPopoverProps<TKey>): JSX.Element => {
  return <BasePopover triggerRef={triggerRef} isOpen={isOpen} onClose={onClose} style={style}>
      <div className={styles.menuContainer}>
        {options.map((option, index) => {
        if (!userRole) return null;
        if (option.allowedRoles && !option.allowedRoles.includes(userRole)) return null;
        return <motion.button key={index} onClick={() => onOptionClick(option.key)} className={styles.optionButton} variants={itemAnimation}>
              {option.icon && <option.icon size={16} color={"currentColor"} />}
              <span>{option.name}</span>
            </motion.button>;
      })}
      </div>
    </BasePopover>;
};
export default MenuPopover;