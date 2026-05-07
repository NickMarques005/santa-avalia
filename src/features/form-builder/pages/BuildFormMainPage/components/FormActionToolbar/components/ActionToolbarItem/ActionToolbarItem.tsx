import React from "react";
import styles from "./ActionToolbarItem.module.scss";
import { ActionToolbarItemProps } from "./types";

const ActionToolbarItem: React.FC<ActionToolbarItemProps> = ({
  icon: Icon,
  label,
  onClick,
  disabled = false,
  title,
}) => {
  return (
    <button
      type="button"
      className={styles.actionItem}
      onClick={onClick}
      disabled={disabled}
      title={title || label}
      aria-label={label}
    >
      {Icon && <Icon size={20} color="currentColor" />}
    </button>
  );
};

export default ActionToolbarItem;
