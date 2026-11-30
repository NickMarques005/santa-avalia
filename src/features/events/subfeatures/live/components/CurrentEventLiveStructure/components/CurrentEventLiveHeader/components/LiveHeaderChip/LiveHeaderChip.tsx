import React, { forwardRef } from "react";
import clsx from "clsx";
import styles from "./LiveHeaderChip.module.scss";

export type LiveHeaderChipTone = "neutral" | "warning" | "critical";
export type LiveHeaderChipSize = "md" | "sm";

interface LiveHeaderChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "value"> {
  // ícone (ou avatares) à esquerda
  icon?: React.ReactNode;
  // bolinha no canto superior direito do ícone — "live" pulsa verde, "idle" é cinza
  dot?: "live" | "idle" | null;
  value?: React.ReactNode;
  label?: string;
  tone?: LiveHeaderChipTone;
  size?: LiveHeaderChipSize;
  // 0–100: barra fina na base do chip; null/undefined = sem barra
  progress?: number | null;
  isActive?: boolean;
  // só o ícone (ex: sessão) — vira um botão quadrado
  iconOnly?: boolean;
}

// Botão de vidro base das métricas compactas do header ao vivo (online, tempo,
// sessão, progresso). Cada métrica compõe este chip e cuida do próprio popover.
const LiveHeaderChip = forwardRef<HTMLButtonElement, LiveHeaderChipProps>(
  (
    {
      icon,
      dot = null,
      value,
      label,
      tone = "neutral",
      size = "md",
      progress = null,
      isActive = false,
      iconOnly = false,
      className,
      type = "button",
      ...rest
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={clsx(
        styles.chip,
        styles[`tone-${tone}`],
        styles[`size-${size}`],
        iconOnly && styles.iconOnly,
        isActive && styles.active,
        className,
      )}
      aria-haspopup="dialog"
      aria-expanded={isActive}
      {...rest}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
          {dot && <span className={clsx(styles.dot, styles[`dot-${dot}`])} />}
        </span>
      )}

      {!iconOnly && (value !== undefined || label) && (
        <span className={styles.text}>
          {value !== undefined && <span className={styles.value}>{value}</span>}
          {label && <span className={styles.label}>{label}</span>}
        </span>
      )}

      {progress !== null && (
        <span className={styles.bar} aria-hidden="true">
          <span className={styles.barFill} style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </span>
      )}
    </button>
  ),
);

LiveHeaderChip.displayName = "LiveHeaderChip";

export default LiveHeaderChip;
