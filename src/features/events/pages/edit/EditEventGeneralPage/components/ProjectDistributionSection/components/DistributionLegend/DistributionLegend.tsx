import React from "react";
import clsx from "clsx";
import styles from "./DistributionLegend.module.scss";
import { DistributionLegendProps } from "./types";

// Legenda em tabela: ● status · quantidade · (%). Passar o mouse numa linha põe a
// fatia correspondente em foco no donut.
const DistributionLegend: React.FC<DistributionLegendProps> = ({
  items,
  activeStatus,
  onActiveChange,
}) => (
  <ul className={styles.legend}>
    {items.map((item) => (
      <li
        key={item.status}
        className={clsx(
          styles.item,
          activeStatus && activeStatus !== item.status && styles.dimmed,
          item.count === 0 && styles.zero,
        )}
        onMouseEnter={() => onActiveChange(item.status)}
        onMouseLeave={() => onActiveChange(null)}
      >
        <span
          className={styles.dot}
          style={{ background: item.color }}
          aria-hidden="true"
        />
        <span className={styles.label}>{item.label}</span>
        <span className={styles.count}>{item.count}</span>
        <span className={styles.percentage}>({item.percentage}%)</span>
      </li>
    ))}
  </ul>
);

export default DistributionLegend;
