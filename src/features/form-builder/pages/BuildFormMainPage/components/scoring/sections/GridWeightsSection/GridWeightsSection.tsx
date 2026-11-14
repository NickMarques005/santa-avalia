import React from "react";
import clsx from "clsx";
import styles from "./GridWeightsSection.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { GridWeightsSectionProps } from "./types";
import { TbEdit, TbPlus, TbTable } from "react-icons/tb";

const GridWeightsSection: React.FC<GridWeightsSectionProps> = ({
  grid,
  gridWeights,
  onOpenEditor,
  className,
}) => {
  const hasWeightsConfigured =
    gridWeights?.enabled && Object.keys(gridWeights.weights).length > 0;

  const configuredCount = gridWeights?.enabled
    ? Object.keys(gridWeights.weights).length
    : 0;

  const totalCells = grid.rows.length * grid.cols.length;

  const totalConfiguredPoints = gridWeights?.enabled
    ? Object.values(gridWeights.weights).reduce((sum, pts) => sum + pts, 0)
    : 0;

  return (
    <div className={clsx(styles.gridWeightsSection, className)}>
      <div className={styles.sectionHeader}>
        <div className={styles.headerInfo}>
          <TbTable size={16} color="#6b7280" />
          <span className={styles.sectionLabel}>Pesos da grade</span>
          {hasWeightsConfigured && (
            <span className={clsx(styles.badge, "theme-badge")}>
              {configuredCount}/{totalCells} células
            </span>
          )}
        </div>
        <IconToggleButton
          icon={hasWeightsConfigured ? TbEdit : TbPlus}
          iconSize={16}
          ariaLabel={
            hasWeightsConfigured
              ? "Editar pesos da grade"
              : "Adicionar pesos na grade"
          }
          onClick={onOpenEditor}
          variant="filled"
          scheme="neutral"
          size="sm"
          className="theme-secondary-btn"
        />
      </div>

      {hasWeightsConfigured ? (
        <div className={styles.gridInfo}>
          <InfoMessage dismissible={false}
            description={`${configuredCount} de ${totalCells} células possuem peso configurado (${totalConfiguredPoints.toFixed(2)} pts total).`}
            variant="default"
            compact={true}
            hasIcon={true}
          />
        </div>
      ) : (
        <div className={styles.gridInfo}>
          <InfoMessage dismissible={false}
            description="Nenhuma célula da grade possui peso configurado."
            variant="default"
            compact={true}
            hasIcon={true}
          />
        </div>
      )}
    </div>
  );
};

export default GridWeightsSection;
