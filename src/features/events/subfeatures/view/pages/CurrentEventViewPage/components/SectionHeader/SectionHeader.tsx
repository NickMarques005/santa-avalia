import React from "react";
import styles from "./SectionHeader.module.scss";

export interface SectionHeaderProps {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  subtitle?: string;
  // id do <h2>, para o aria-labelledby da <section>
  titleId?: string;
  // Controles à direita (paginação, contadores, ...)
  actions?: React.ReactNode;
}

// Cabeçalho padrão das seções "de destaque" da página do evento (Projetos, Recursos)
const SectionHeader: React.FC<SectionHeaderProps> = ({
  icon,
  eyebrow,
  title,
  subtitle,
  titleId,
  actions,
}) => (
  <div className={styles.sectionHeader}>
    <div className={styles.headerText}>
      <div className={styles.eyebrow}>
        <span className={styles.eyebrowIcon} aria-hidden="true">
          {icon}
        </span>
        <span className={styles.eyebrowLabel}>{eyebrow}</span>
      </div>
      <h2 id={titleId} className={styles.sectionTitle}>
        {title}
      </h2>
      {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
    </div>

    {actions && <div className={styles.actions}>{actions}</div>}
  </div>
);

export default SectionHeader;
