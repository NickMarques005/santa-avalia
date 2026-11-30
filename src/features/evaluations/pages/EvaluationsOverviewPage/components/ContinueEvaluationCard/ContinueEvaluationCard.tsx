import React from "react";
import styles from "./ContinueEvaluationCard.module.scss";
import { TbPencilStar } from "react-icons/tb";
import { LuFolderOpen, LuPencil } from "react-icons/lu";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import type { ActiveEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { getEventColorTint } from "@/features/tasks/constants/eventTaskColorPalette.constants";
import Button from "@/shared/components/controls/toggle/button/Button/Button";

interface ContinueEvaluationCardProps {
  item: ActiveEvaluationItem;
  onResume: (item: ActiveEvaluationItem) => void;
}

const ContinueEvaluationCard: React.FC<ContinueEvaluationCardProps> = ({
  item,
  onResume,
}) => {
  const eventTint = getEventColorTint(item.eventId);

  return (
    <div className={styles.card}>
      <div className={styles.iconRow}>
        <div className={styles.iconWrap}>
          <TbPencilStar size={30} color="#fff" />

          <div className={styles.avatarWrap}>
            {item.projectImage ? (
              <img
                src={item.projectImage}
                alt=""
                className={styles.avatarImg}
              />
            ) : (
              <LuFolderOpen size={18} className={styles.avatarFallbackIcon} />
            )}
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <h4 className={styles.title}>{item.projectName}</h4>
        <span
          className={styles.eventTag}
          style={{ background: eventTint.bg, color: eventTint.text }}
        >
          {item.eventName}
        </span>

        <span className={styles.pausedSince}>
          Você parou {formatRelativeTimeFromNow(item.lastActivityAt)}
        </span>
      </div>

      <div className={styles.footer}>
        <div className={styles.progressRow}>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${item.progressPct}%` }}
            />
          </div>
          <span className={styles.progressLabel}>{item.progressPct}%</span>
        </div>

        <Button
          onClick={() => onResume(item)}
          scheme={"primary"}
          variant={"glass"}
          radius={"pill"}
          width={"100%"}
        >
          Retomar
          <LuPencil />
        </Button>
      </div>
    </div>
  );
};

export default ContinueEvaluationCard;
