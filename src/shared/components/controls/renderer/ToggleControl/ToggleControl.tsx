import React from "react";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import clsx from "clsx";
import styles from "./ToggleControl.module.scss";
import { ToggleControlProps } from "./types";

const ToggleControl: React.FC<ToggleControlProps> = ({
  label,
  description,
  checked,
  onChange,
  gradient,
  useGradient = false,
  className,
}) => {
  return (
    <div className={clsx(styles.toggleRow, className)}>
      <div className={styles.toggleInfo}>
        <span className={styles.toggleLabel}>{label}</span>
        {description && (
          <span className={styles.toggleDescription}>{description}</span>
        )}
      </div>
      <MuiSwitchButton
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        activeGradient={useGradient ? gradient : undefined}
        size="medium"
      />
    </div>
  );
};

export default ToggleControl;
