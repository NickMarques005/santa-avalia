import React from "react";
import styles from "./StatCard.module.scss";

export type StatCardTone = "accent" | "muted" | "live";

interface StatCardProps {
  icon: React.ReactNode;
  tone?: StatCardTone;
  label: string;
  value: React.ReactNode;
  subtitle: React.ReactNode;
  /** Barra fina acima da linha do rodapé (etapas, ocupação…). */
  footerTrack?: React.ReactNode;
  footerText: React.ReactNode;
  /** Valor/pill à direita do rodapé; desce pra linha de baixo se faltar espaço. */
  footerAside?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  tone = "accent",
  label,
  value,
  subtitle,
  footerTrack,
  footerText,
  footerAside,
}) => (
  <article className={styles.statCard} data-tone={tone}>
    <div className={styles.cardHeader}>
      <div className={styles.iconBox}>{icon}</div>
      <span className={styles.cardLabel}>{label}</span>
    </div>
    <div className={styles.cardBody}>
      <h2 className={styles.cardValue}>{value}</h2>
      <p className={styles.cardSubtitle}>{subtitle}</p>
    </div>
    <div className={styles.cardFooter}>
      {footerTrack}
      <div className={styles.footerRow}>
        <span className={styles.footerText}>{footerText}</span>
        {footerAside}
      </div>
    </div>
  </article>
);

export default StatCard;
