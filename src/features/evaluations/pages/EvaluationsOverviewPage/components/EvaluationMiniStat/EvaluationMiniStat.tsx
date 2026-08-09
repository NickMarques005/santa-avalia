import React from "react";
import styles from "./EvaluationMiniStat.module.scss";
import { LuInfo } from "react-icons/lu";
import type { IconType } from "react-icons";

interface EvaluationMiniStatProps {
  icon: IconType;
  label: string;
  value: number;
  sublabel: string;
  tooltip?: string;
}

const EvaluationMiniStat: React.FC<EvaluationMiniStatProps> = ({
  icon: Icon,
  label,
  value,
  sublabel,
  tooltip,
}) => (
  <div className={styles.card}>
    <div className={styles.iconWrap}>
      <Icon size={22} color="#fff" />
    </div>
    <div className={styles.body}>
      <span className={styles.label}>
        {label}
        {tooltip && (
          <LuInfo size={13} className={styles.infoIcon} title={tooltip} />
        )}
      </span>
      <span className={styles.value}>{value}</span>
      <span className={styles.sublabel}>{sublabel}</span>
    </div>
  </div>
);

export default EvaluationMiniStat;
