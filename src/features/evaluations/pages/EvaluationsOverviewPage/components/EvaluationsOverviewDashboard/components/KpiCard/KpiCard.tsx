import React from "react";
import clsx from "clsx";
import type { IconType } from "react-icons";
import styles from "./KpiCard.module.scss";

interface KpiCardProps {
  icon: IconType;
  title: string;
  value: React.ReactNode;
  // Ao lado do valor (ex.: o "± 0,9" da nota média).
  valueSuffix?: React.ReactNode;
  footer?: React.ReactNode;
  // Mini gráfico à direita (ex.: `Sparkline`).
  spark?: React.ReactNode;
  className?: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ icon: Icon, title, value, valueSuffix, footer, spark, className }) => (
  <div className={clsx(styles.card, className)}>
    <span className={styles.icon} aria-hidden="true">
      <Icon size={22} />
    </span>

    <div className={styles.body}>
      <span className={styles.title}>{title}</span>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {valueSuffix && <span className={styles.suffix}>{valueSuffix}</span>}
      </div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </div>

    {spark && <div className={styles.spark}>{spark}</div>}
  </div>
);

export default KpiCard;
