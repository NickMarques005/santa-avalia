import React from "react";
import { LuClock, LuFileText } from "react-icons/lu";
import { ActiveEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import styles from "./ActiveEvaluationCard.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";

function getProgressColor(pct: number) {
  if (pct >= 80) return "#dc2626";
  if (pct >= 40) return "#f97316";
  return "#d1d5db";
}

function getProgressBadgeStyle(pct: number) {
  if (pct >= 80)
    return { color: "#dc2626", background: "#fff1f2", borderColor: "#fecaca" };
  if (pct >= 40)
    return { color: "#f97316", background: "#fff7ed", borderColor: "#fed7aa" };
  return { color: "#6b7280", background: "#f9fafb", borderColor: "#f3f4f6" };
}

interface Props {
  item: ActiveEvaluationItem;
  /** Já enviada (fallback "recentes"): mostra a nota no lugar do progresso. */
  submitted?: boolean;
}

const ActiveEvaluationCard: React.FC<Props> = ({ item, submitted = false }) => {
  const pct = item.progressPct;
  const badgeStyle = getProgressBadgeStyle(pct);

  return (
    <div className={styles.card}>
      {/* Ícone do projeto + avatar do avaliador sobreposto */}
      <div className={styles.projectIconWrap}>
        {item.projectImage ? (
          <img
            src={item.projectImage}
            alt={item.projectName}
            className={styles.projectImg}
          />
        ) : (
          <span className={styles.projectIconFallback}>
            <LuFileText size={18} strokeWidth={1.8} />
          </span>
        )}
        {/* Avatar do avaliador — canto inferior direito */}
        <div className={styles.evaluatorBadge} title={item.evaluatorName}>
          {/* Sem foto: o avatar padrão do app (ícone), não iniciais. */}
          <ProfileAvatar avatarImage={item.evaluatorAvatar} size={18} />
          {!submitted && <span className={styles.activeDot} />}
        </div>
      </div>

      {/* Content com wrap */}
      <div className={styles.content}>
        {/* Info principal */}
        <div className={styles.info}>
          <span className={styles.projectName}>{item.projectName}</span>

          <div className={styles.metaRow}>
            <span className={styles.evaluatorName}>{item.evaluatorName}</span>
            <span className={styles.separator}>·</span>
            <span className={styles.eventName}>{item.eventName}</span>
          </div>

          {!submitted && <div className={styles.progressRow}>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{ width: `${pct}%`, background: getProgressColor(pct) }}
              />
            </div>
            <span className={styles.progressLabel}>
              {item.criteriaFilled}
              <span className={styles.progressTotal}>
                /{item.criteriaTotal}
              </span>
            </span>
          </div>}
        </div>

        {/* Badge de % (ou nota, se enviada) + tempo */}
        <div className={styles.rightCol}>
          {submitted ? (
            <div className={styles.pctBadge} title="Nota final (0–10)">
              {item.score == null ? "—" : item.score.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}
            </div>
          ) : (
            <div className={styles.pctBadge} style={badgeStyle}>
              {pct}%
            </div>
          )}
          <span className={styles.elapsed}>
            <LuClock size={10} />
            {formatRelativeTimeFromNow(item.lastActivityAt)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActiveEvaluationCard;
