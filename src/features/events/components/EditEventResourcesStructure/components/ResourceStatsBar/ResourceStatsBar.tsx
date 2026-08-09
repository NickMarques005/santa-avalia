import React from "react";
import { IconType } from "react-icons";
import styles from "./ResourceStatsBar.module.scss";

export interface ResourceStatsBarItem {
  key: string;
  icon: IconType;
  value: string | number;
  label: string;
}

interface ResourceStatsBarProps {
  items: ResourceStatsBarItem[];
}

const ResourceStatsBar: React.FC<ResourceStatsBarProps> = ({ items }) => (
  <div className={styles.bar}>
    {items.map((item) => (
      <div key={item.key} className={styles.item}>
        <span className={styles.iconTile}>
          <item.icon size={18} />
        </span>
        <span className={styles.textGroup}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </span>
      </div>
    ))}
  </div>
);

export default ResourceStatsBar;
