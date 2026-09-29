import React from "react";
import clsx from "clsx";
import styles from "./ChoiceButton.module.scss";
import { ChoiceButtonProps } from "./types";

// Botão de opção em bloco (largura cheia, ícone opcional à esquerda,
// destaque de borda/fundo quando ativo) — diferente do ToggleGroup/
// PillSelectGroup (segmentado/pill horizontal): pensado pra listas
// verticais compactas com rótulos mais descritivos (ex: popovers estreitos).
// Extraído do padrão repetido em EditSessionInfoPopover.
const ChoiceButton: React.FC<ChoiceButtonProps> = ({
  label,
  icon: Icon,
  iconSize = 14,
  active = false,
  onClick,
  disabled = false,
  ariaLabel,
  className,
}) => {
  return (
    <button
      type="button"
      className={clsx(styles.choice, active && styles.active, className)}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      aria-label={ariaLabel}
    >
      {Icon && <Icon size={iconSize} />}
      <span className={styles.label}>{label}</span>
    </button>
  );
};

export default ChoiceButton;
