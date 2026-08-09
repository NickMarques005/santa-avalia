import React from "react";
import styles from "./OverviewFormTypeToggle.module.scss";

interface FormIndividualIconProps {
  active?: boolean;
}

// Composição em camadas — documento (form) atrás, avatar (individual) na
// frente com leve offset/rotação, no mesmo princípio visual da Canva:
// forma base fixa + elemento variável sobreposto, dando profundidade.
const FormIndividualIcon: React.FC<FormIndividualIconProps> = ({ active }) => (
  <span className={styles.iconStack} aria-hidden>
    <svg
      className={styles.iconBack}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect x="4" y="2" width="14" height="19" rx="2.5" fill={active ? "rgba(255,255,255,0.85)" : "#e5e7eb"} />
      <line x1="7.5" y1="7" x2="14.5" y2="7" stroke={active ? "#b91c1c" : "#9ca3af"} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7.5" y1="10.5" x2="14.5" y2="10.5" stroke={active ? "#b91c1c" : "#9ca3af"} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="7.5" y1="14" x2="12" y2="14" stroke={active ? "#b91c1c" : "#9ca3af"} strokeWidth="1.4" strokeLinecap="round" />
    </svg>

    <svg
      className={styles.iconFront}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="11" fill={active ? "#ffffff" : "#f3f4f6"} stroke={active ? "#fecaca" : "#d1d5db"} strokeWidth="1" />
      <circle cx="12" cy="9.5" r="3.5" fill={active ? "#ef4444" : "#9ca3af"} />
      <path
        d="M5 19c1.2-3.2 4-4.8 7-4.8s5.8 1.6 7 4.8"
        stroke={active ? "#ef4444" : "#9ca3af"}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  </span>
);

export default FormIndividualIcon;