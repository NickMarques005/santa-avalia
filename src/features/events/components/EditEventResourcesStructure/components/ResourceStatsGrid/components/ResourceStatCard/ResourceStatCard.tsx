import React from "react";
import { IconType } from "react-icons";
import styles from "./ResourceStatCard.module.scss";

interface ResourceStatCardProps {
  icon: IconType;
  value: string | number;
  label: string;
  description?: string;
}

const ResourceStatCard: React.FC<ResourceStatCardProps> = ({
  icon: Icon,
  value,
  label,
  description,
}) => (
  <div className={styles.card}>
    <div className={styles.iconTile}>
      <Icon size={20} />
    </div>
    <div className={styles.info}>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
      {description && <span className={styles.description}>{description}</span>}
    </div>
  </div>
);

export default ResourceStatCard;
