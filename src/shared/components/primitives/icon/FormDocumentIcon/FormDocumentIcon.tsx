import React from "react";
import clsx from "clsx";
import styles from "./FormDocumentIcon.module.scss";

const DEFAULT_COLOR = "#ac2c30";

interface FormDocumentIconProps {
  size?: number;
  /** Cor da folha (qualquer cor CSS). A dobra usa um tom mais escuro dessa mesma cor; as linhas são claras. */
  color?: string;
  /** Inclinação em graus (negativo = anti-horário). */
  tilt?: number;
  className?: string;
}

/**
 * Ícone de formulário (folha com canto dobrado + 2 itens de lista). Cor da folha pela prop `color`; um pai ainda
 * pode forçar por CSS com `--form-doc-fill` (ex.: estado de erro). Dobra/linhas: `--form-doc-fold`/`--form-doc-lines`.
 * Sombra fica no wrapper, sem <filter>.
 */
const FormDocumentIcon: React.FC<FormDocumentIconProps> = ({
  size = 48,
  color = DEFAULT_COLOR,
  tilt = 0,
  className,
}) => (
  <svg
    className={clsx(styles.icon, className)}
    width={size * (40 / 48)}
    height={size}
    viewBox="0 0 40 48"
    style={
      {
        "--form-doc-color": color,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
      } as React.CSSProperties
    }
    aria-hidden
    focusable="false"
  >
    <path className={styles.body} d="M6 0h21l13 13v29a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6Z" />
    <path className={styles.fold} d="M27 0v9a4 4 0 0 0 4 4h9Z" />
    <g className={styles.lines}>
      <circle cx="10" cy="24" r="3" />
      <circle cx="10" cy="34" r="3" />
      <rect x="16" y="21.5" width="16" height="5" rx="2.5" />
      <rect x="16" y="31.5" width="16" height="5" rx="2.5" />
    </g>
  </svg>
);

export default FormDocumentIcon;
