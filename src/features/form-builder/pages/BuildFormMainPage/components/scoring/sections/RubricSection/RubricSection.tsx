import React, { useMemo } from "react";
import clsx from "clsx";
import styles from "./RubricSection.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { RubricSectionProps } from "./types";
import { formatPoints } from "@/shared/utils/points/formatPoints";
import { TbEdit, TbListCheck, TbPlus } from "react-icons/tb";

const RubricSection: React.FC<RubricSectionProps> = ({
  hasRubric,
  rubricLevels,
  onOpenEditor,
  className,
}) => {
  // Níveis da rubrica ordenados
  const sortedRubricLevels = useMemo(() => {
    return [...rubricLevels].sort((a, b) => a.order - b.order);
  }, [rubricLevels]);

  return (
    <div className={clsx(styles.rubricSection, className)}>
      <div className={styles.rubricHeader}>
        <div className={styles.rubricInfo}>
          <div className={styles.titleContainer}>
            <TbListCheck size={16} color="#6b7280" />
            <span className={styles.rubricLabel}>Rubrica de avaliação</span>
          </div>
          {hasRubric && (
            <span className={clsx(styles.rubricBadge, "theme-badge")}>
              {rubricLevels.length}{" "}
              {rubricLevels.length === 1 ? "nível" : "níveis"}
            </span>
          )}
        </div>
        <IconToggleButton
          icon={hasRubric ? TbEdit : TbPlus}
          iconSize={16}
          ariaLabel={hasRubric ? "Editar rubrica" : "Configurar rubrica"}
          onClick={onOpenEditor}
          variant="filled"
          scheme="neutral"
          size="sm"
          className="theme-secondary-btn"
        />
      </div>

      {/* Preview dos níveis */}
      {hasRubric && sortedRubricLevels.length > 0 && (
        <div className={styles.rubricLevelsPreview}>
          {sortedRubricLevels.map((level, index) => (
            <div key={level.id} className={styles.rubricLevelItem}>
              <div className={styles.levelInfo}>
                <span className={styles.levelNumber}>{index + 1}.</span>
                <span className={styles.levelLabel}>{level.label}</span>
              </div>
              <span className={styles.levelPoints}>
                {formatPoints(level.points)} pts
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RubricSection;
