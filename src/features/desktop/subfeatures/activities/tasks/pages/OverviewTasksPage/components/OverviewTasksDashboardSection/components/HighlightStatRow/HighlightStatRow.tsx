import React from "react";
import { IconType } from "react-icons";
import styles from "./HighlightStatRow.module.scss";

interface HighlightStatRowProps {
  icon: IconType;
  value: number;
  label: string;
  sublabel: string;
  onClick?: () => void;
}

const HighlightStatRow: React.FC<HighlightStatRowProps> = ({
  icon: Icon,
  value,
  label,
  sublabel,
  onClick,
}) => {
  const isInteractive = Boolean(onClick);

  return (
    <div
      className={styles.row}
      role={isInteractive ? "button" : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
    >
      <span className={styles.iconTile} aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className={styles.textBlock}>
        <span className={styles.value}>{value}</span>
        <span className={styles.label}>{label}</span>
        <span className={styles.sublabel}>{sublabel}</span>
      </div>
    </div>
  );
};

export default HighlightStatRow;
