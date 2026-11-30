import React from "react";
import { Link } from "react-router-dom";
import styles from "./ActivityUnreadChip.module.scss";
import { ActivityUnreadChipProps } from "./types";

// Chip "Não lidas [N]" do header — leva pro feed completo de atividades.
const ActivityUnreadChip: React.FC<ActivityUnreadChipProps> = ({ count, to }) => (
  <Link to={to} className={styles.chip} aria-label={`Atividades não lidas: ${count}`}>
    <span>Não lidas</span>
    {count > 0 && <span className={styles.count}>{count}</span>}
  </Link>
);

export default ActivityUnreadChip;
