import React from "react";
import clsx from "clsx";
import { LuCheck } from "react-icons/lu";
import type { ToggleChipProps } from "./types";
import styles from "./ToggleChip.module.scss";

// Chip clicável com estado marcado/desmarcado (multi-seleção). A cor vem das
// CSS vars --chip-bg / --chip-border / --chip-color / --chip-dot, definidas
// por quem usa (via className/style); sem elas, cai num tom neutro.
const ToggleChip: React.FC<ToggleChipProps> = ({
  label,
  selected,
  onToggle,
  count,
  icon,
  disabled = false,
  className,
  style,
}) => (
  <button
    type="button"
    className={clsx(styles.chip, selected && styles.selected, className)}
    style={style}
    aria-pressed={selected}
    disabled={disabled}
    onClick={onToggle}
  >
    <span className={styles.indicator} aria-hidden="true">
      {selected ? (
        <LuCheck className={styles.check} />
      ) : (
        (icon ?? <span className={styles.dot} />)
      )}
    </span>
    <span className={styles.label}>{label}</span>
    {count !== undefined && <span className={styles.count}>{count}</span>}
  </button>
);

export default ToggleChip;
