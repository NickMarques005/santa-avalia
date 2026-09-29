import React from "react";
import clsx from "clsx";
import styles from "./ResponseQuestionWeightCard.module.scss";
import { ResponseQuestionWeightCardProps } from "./types";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { LuZap } from "react-icons/lu";
import { TbClipboardCheck, TbWeight } from "react-icons/tb";
const SCORING_TYPE_LABEL: Record<string, string> = {
  auto: "Auto",
  manual: "Rubrica",
};
const ResponseQuestionWeightCard: React.FC<ResponseQuestionWeightCardProps> = ({
  questionScore,
  showEarnedPoints = true,
  readOnly = false,
  themeColor = "primary",
  className,
}) => {
  const { scoringType, maxPoints, earnedPoints, percentage, isAnswered } =
    questionScore;
  const shouldShowEarned = showEarnedPoints && isAnswered;
  const typeLabel = SCORING_TYPE_LABEL[scoringType] ?? scoringType;
  console.log("IS ANSWERING: ", isAnswered, questionScore);
  if (readOnly) {
    return (
      <div
        className={clsx(
          styles.weightCard,
          styles.readOnly,
          "theme-primary-card-bg",
          className,
        )}
      >
        <div className={styles.readOnlyContent}>
          <div className={styles.readOnlyLeft}>
            <span
              className={clsx(styles.readOnlyLabel, "theme-text-secondary")}
            >
              Nota da questão
            </span>
            <div className={clsx(styles.readOnlyTypeBadge, "theme-badge")}>
              {scoringType === "auto" ? (
                <LuZap color="currentColor" />
              ) : (
                <TbClipboardCheck color="currentColor" />
              )}
              <span>{typeLabel}</span>
            </div>
          </div>

          <div className={styles.readOnlyRight}>
            {shouldShowEarned ? (
              <div className={styles.readOnlyScore}>
                <span
                  className={clsx(styles.readOnlyEarned, "theme-text-primary")}
                >
                  {formatPoints(earnedPoints)}
                </span>
                <span
                  className={clsx(
                    styles.readOnlyDivider,
                    "theme-text-secondary",
                  )}
                >
                  /
                </span>
                <span
                  className={clsx(styles.readOnlyMax, "theme-text-secondary")}
                >
                  {formatPoints(maxPoints)}
                </span>
                <span
                  className={clsx(styles.readOnlyUnit, "theme-text-secondary")}
                >
                  pts
                </span>
                <span
                  className={clsx(
                    styles.readOnlyPercentage,
                    "theme-text-secondary",
                  )}
                >
                  ({Math.round(percentage)}%)
                </span>
              </div>
            ) : (
              <div className={styles.readOnlyUnanswered}>
                <span
                  className={clsx(styles.readOnlyMax, "theme-text-secondary")}
                >
                  {formatPoints(maxPoints)} pts
                </span>
                <span
                  className={clsx(
                    styles.readOnlyNotAnswered,
                    "theme-text-secondary",
                  )}
                >
                  — Não respondido
                </span>
              </div>
            )}
          </div>
        </div>

        {shouldShowEarned && (
          <GenericProgressBar
            progress={percentage}
            height={3}
            trackClassName={styles.customBarTrack}
            fillClassName={`theme-progress-fill-${themeColor}`}
            className={styles.progressBar}
          />
        )}
      </div>
    );
  }
  return (
    <div
      className={clsx(styles.weightCard, "theme-primary-card-bg", className)}
    >
      <div className={styles.cardContent}>
        <div className={styles.leftSection}>
          <div className={styles.titleContainer}>
            <h4 className={styles.weightTitle}>Valor da questão</h4>
            <div className={clsx(styles.typeBadge, "theme-badge")}>
              <span>{typeLabel}</span>
            </div>
          </div>

          <div className={styles.weightBadge}>
            <TbWeight size={16} color="currentColor" />
            <div className={styles.weightValueContainer}>
              <span className={styles.maxPoints}>{formatPoints(maxPoints)}</span>
              <span className={styles.pointsLabel}>pts</span>
            </div>
          </div>
        </div>

        <div className={styles.rightSection}>
          {shouldShowEarned ? (
            <div className={styles.earnedContainer}>
              <div className={styles.earnedPoints}>
                <span
                  className={clsx(styles.earnedValue, "theme-text-primary")}
                >
                  {formatPoints(earnedPoints)}
                </span>
                <span
                  className={clsx(styles.earnedLabel, "theme-text-primary")}
                >
                  pts
                </span>
              </div>
              <span
                className={clsx(styles.percentageText, "theme-text-secondary")}
              >
                {percentage.toFixed(0)}%
              </span>
            </div>
          ) : (
            <div className={styles.emptyEarned}>
              <span className={styles.placeholderText}>—</span>
            </div>
          )}
        </div>
      </div>

      {shouldShowEarned && (
        <GenericProgressBar
          progress={percentage}
          height={4}
          trackClassName={styles.customBarTrack}
          fillClassName={`theme-progress-fill-${themeColor}`}
          className={styles.progressBar}
        />
      )}
    </div>
  );
};
export default ResponseQuestionWeightCard;
