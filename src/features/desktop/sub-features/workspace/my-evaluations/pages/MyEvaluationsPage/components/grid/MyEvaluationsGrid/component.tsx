import React, { useState, useEffect } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import styles from "./MyEvaluationsGrid.module.scss";
import EmptyMyEvaluationFallback from "../../fallback/EmptyMyEvaluationsFallback";
import { useEvaluationOptionsMenu } from "../../../hooks/useEvaluationOptionMenu";
import { MyEvaluationsGridProps } from "./types";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import DefaultEvaluationGridCard from "@/shared/components/card/evaluation/DefaultEvaluationGridCard";

const MyEvaluationsGrid: React.FC<MyEvaluationsGridProps> = ({ myEvaluations }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { isMenuOpen, handleToggleMenu } = useEvaluationOptionsMenu();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [myEvaluations]);

  return (
    <BaseGrid
      items={myEvaluations}
      renderCard={(evaluation) => (
        <DefaultEvaluationGridCard
          key={evaluation.id}
          evaluation={evaluation}
          className={styles.myEvaluationCard}
          onToggleMenu={() => handleToggleMenu(evaluation.id)}
          isMenuOpen={isMenuOpen}
        />
      )}
      isEmpty={myEvaluations.length === 0}
      emptyComponent={<EmptyMyEvaluationFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.myEvaluationsGridWrapper}
      className={styles.myEvaluationsGrid}
      minCardWidth={280}
      gap={8}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={20}
          cardMinWidth={280}
          cardHeight="250px"
          gridClassName={styles.myEvaluationsGrid}
        />
      }
    />
  );
};

export default MyEvaluationsGrid;