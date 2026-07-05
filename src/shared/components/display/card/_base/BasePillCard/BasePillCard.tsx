import { LuX } from "react-icons/lu";
import clsx from "clsx";
import styles from "./BasePillCard.module.scss";
import type { BasePillCardProps } from "./types";

const BasePillCard = ({
  label,
  icon,
  background,
  color,
  onCancel,
  className,
}: BasePillCardProps) => {
  return (
    <div
      className={clsx(styles.pill, className)}
      style={{ background, color }}
    >
      {icon && <span className={styles.iconWrap}>{icon}</span>}
      <span className={styles.label}>{label}</span>
      {onCancel && (
        <button
          type="button"
          className={styles.cancelButton}
          onClick={onCancel}
          aria-label={`Remover filtro: ${label}`}
        >
          <LuX size={13} />
        </button>
      )}
    </div>
  );
};

export default BasePillCard;