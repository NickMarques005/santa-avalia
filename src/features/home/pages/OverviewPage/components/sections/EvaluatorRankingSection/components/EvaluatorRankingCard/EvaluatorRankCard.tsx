import React from "react";
import { LuMedal } from "react-icons/lu";
import { EvaluatorRankingItem } from "@/shared/types/features/evaluation/evaluation.item.types";
import styles from "./EvaluatorRankCard.module.scss";

const MEDAL: Record<number, { color: string; bg: string }> = {
  1: { color: "#b45309", bg: "#fef3c7" },
  2: { color: "#64748b", bg: "#f1f5f9" },
  3: { color: "#92400e", bg: "#fde8d0" },
};

function getBarColor(pct: number) {
  if (pct >= 80) return "#60dc26";
  if (pct >= 50) return "#f97316";
  return "#d1d5db";
}

interface Props {
  item: EvaluatorRankingItem;
  rank: number;
}

const EvaluatorRankCard: React.FC<Props> = ({ item, rank }) => {
  const pct =
    item.totalAssigned > 0
      ? Math.round((item.completedEvaluations / item.totalAssigned) * 100)
      : 0;
  const medal = MEDAL[rank];
  const initials = item.name
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className={styles.card}>
      {/* Rank */}
      <div className={styles.rank}>
        {medal ? (
          <span className={styles.medalWrap} style={{ background: medal.bg }}>
            <LuMedal size={20} color={medal.color} strokeWidth={2.5} />
          </span>
        ) : (
          <span className={styles.rankNumber}>{rank}</span>
        )}
      </div>

      {/* Avatar */}
      <div className={styles.avatar}>
        {item.avatar ? (
          <img src={item.avatar} alt={item.name} className={styles.avatarImg} />
        ) : (
          <span className={styles.avatarFallback}>{initials}</span>
        )}
      </div>

      <div className={styles.content}>
        {/* Info */}
        <div className={styles.info}>
          <span className={styles.name}>{item.name}</span>

          <div className={styles.barRow}>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ width: `${pct}%`, background: getBarColor(pct) }}
              />
            </div>
            <span className={styles.count}>
              {item.completedEvaluations}
              <span className={styles.countTotal}>/{item.totalAssigned}</span>
            </span>
          </div>
        </div>

        {/* Badge de percentual */}
        <div
          className={styles.percentageBadge}
          style={{
            color: pct >= 80 ? "#dc2626" : pct >= 50 ? "#f97316" : "#6b7280",
            background:
              pct >= 80 ? "#fff1f2" : pct >= 50 ? "#fff7ed" : "#f9fafb",
            borderColor:
              pct >= 80 ? "#fecaca" : pct >= 50 ? "#fed7aa" : "#f3f4f6",
          }}
        >
          {pct}%
        </div>
      </div>
    </div>
  );
};

export default EvaluatorRankCard;
