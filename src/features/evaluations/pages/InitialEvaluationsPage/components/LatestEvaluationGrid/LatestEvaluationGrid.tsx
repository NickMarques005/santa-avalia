import React from "react";
import VirtualizedGrid from "@/shared/components/display/grid/VirtualizedGrid";
import styles from "./LatestEvaluationGrid.module.scss";
import { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";
import LatestEvaluationFallback from "../LatestEvaluationFallback";
import { LatestEvaluationGridProps } from "./types";
import DefaultEvaluationGridCard from "@/shared/components/display/card/evaluation/DefaultEvaluationGridCard";

const LatestEvaluationGrid: React.FC<LatestEvaluationGridProps> = ({
  evaluations,
  filterType,
  isLoading = false,
  onSelectEvaluation,
  isMenuOpen,
  handleToggleMenu,
}) => {
  return (
    <div className={styles.evaluationsContent}>
      <VirtualizedGrid<FormattedEvaluation>
        items={evaluations}
        renderCard={(evaluation) => (
          <DefaultEvaluationGridCard
            key={evaluation.id}
            evaluation={evaluation}
            onClick={() => onSelectEvaluation?.(evaluation)}
            onToggleMenu={() => handleToggleMenu(evaluation.id)}
            isMenuOpen={isMenuOpen}
          />
        )}
        minCardWidth={320}
        gap={16}
        rowHeight={280}
        initialLoading={isLoading}
        isEmpty={evaluations.length === 0}
        emptyComponent={<LatestEvaluationFallback filterType={filterType} />}
        className={styles.evaluationsGrid}
        containerStyle={{ width: "100%" }}
        overscan={2}
      />
    </div>
  );
};

export default LatestEvaluationGrid;
