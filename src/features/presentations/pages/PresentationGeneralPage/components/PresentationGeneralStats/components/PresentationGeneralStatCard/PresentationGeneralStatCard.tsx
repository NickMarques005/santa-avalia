import React from "react";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import type { PresentationGeneralStatCardProps } from "./types";
import styles from "./PresentationGeneralStatCard.module.scss";

// Número da visão geral com rótulo, dica e um link de ação; `aside` fica embaixo da ação (ex.: avatares).
const PresentationGeneralStatCard: React.FC<PresentationGeneralStatCardProps> = ({ icon, value, label, hint, action, aside }) => (
  <div className={styles.card}>
    <IconTile icon={icon} size="md" className={styles.icon} />
    <div className={styles.body}>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
      <span className={styles.hint}>{hint}</span>
    </div>
    <div className={styles.side}>
      {action && (
        <button type="button" className={styles.action} onClick={action.onClick}>
          {action.icon && <action.icon />} {action.label}
        </button>
      )}
      {aside}
    </div>
  </div>
);

export default PresentationGeneralStatCard;
