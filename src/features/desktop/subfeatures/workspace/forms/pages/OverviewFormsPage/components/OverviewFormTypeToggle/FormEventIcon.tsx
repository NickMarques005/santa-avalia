import React from "react";
import styles from "./OverviewFormTypeToggle.module.scss";

interface FormEventIconProps {
  active?: boolean;
}

// Mesmo princípio: documento (form, reaproveitado) atrás + calendário
// (evento) sobreposto na frente.
const FormEventIcon: React.FC<FormEventIconProps> = ({ active }) => (
  <span className={styles.iconStack} aria-hidden>
    <svg
      className={styles.iconBack}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="4"
        y="2"
        width="14"
        height="19"
        rx="2.5"
        fill={active ? "rgba(255,255,255,0.85)" : "#e5e7eb"}
      />
      <line
        x1="7.5"
        y1="7"
        x2="14.5"
        y2="7"
        stroke={active ? "#b91c1c" : "#9ca3af"}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="7.5"
        y1="10.5"
        x2="14.5"
        y2="10.5"
        stroke={active ? "#b91c1c" : "#9ca3af"}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="7.5"
        y1="14"
        x2="12"
        y2="14"
        stroke={active ? "#b91c1c" : "#9ca3af"}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>

    <svg
      className={styles.iconFront}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="2"
        y="4"
        width="20"
        height="18"
        rx="3"
        fill={active ? "#ffffff" : "#f3f4f6"}
        stroke={active ? "#fecaca" : "#d1d5db"}
        strokeWidth="1"
      />
      <rect
        x="2"
        y="4"
        width="20"
        height="5"
        rx="2"
        fill={active ? "#ef4444" : "#9ca3af"}
      />
      <line
        x1="7"
        y1="2"
        x2="7"
        y2="6.5"
        stroke={active ? "#ef4444" : "#9ca3af"}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <line
        x1="17"
        y1="2"
        x2="17"
        y2="6.5"
        stroke={active ? "#ef4444" : "#9ca3af"}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="8" cy="14" r="1.3" fill={active ? "#ef4444" : "#9ca3af"} />
      <circle cx="12" cy="14" r="1.3" fill={active ? "#ef4444" : "#9ca3af"} />
      <circle cx="16" cy="14" r="1.3" fill={active ? "#ef4444" : "#9ca3af"} />
    </svg>
  </span>
);

export default FormEventIcon;
