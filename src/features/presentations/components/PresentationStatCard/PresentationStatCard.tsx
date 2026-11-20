import React from "react";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import type { PresentationStatCardProps } from "./types";
import styles from "./PresentationStatCard.module.scss";

// Número da visão geral com rótulo, dica e um link de ação; `aside` acompanha a ação (ex.: avatares).
// Card estreito: ação sobe para a linha do ícone e o número ganha a largura toda.
const PresentationStatCard: React.FC<PresentationStatCardProps> = ({ icon, value, label, hint, action, aside, valueAddon }) => (
  <div className={styles.card}>
    <div className={styles.inner}>
      <IconTile icon={icon} size="md" className={styles.icon} />
      <div className={styles.body}>
        <div className={styles.valueRow}>
          <span className={styles.value}>{value}</span>
          {valueAddon}
        </div>
        <span className={styles.label}>{label}</span>
        <span className={styles.hint}>{hint}</span>
      </div>
      <div className={styles.side}>
        {action && (
          <button
            type="button"
            className={styles.action}
            onClick={action.onClick}
            aria-label={action.label}
            title={action.label}
          >
            {action.icon && <action.icon />}
            <span className={styles.actionLabel}>{action.label}</span>
          </button>
        )}
        {aside}
      </div>
    </div>
  </div>
);

export default PresentationStatCard;
