import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileMyEvaluationsList.module.scss";
import EmptyMyEvaluationFallback from "../EmptyMyEvaluationsFallback";
import MobileMyEvaluationListCard from "../MobileMyEvaluationListCard";
import { MyEvaluationsListProps } from "./types";
import { useEvaluationOptionsMenu } from "../../../../hooks/useEvaluationOptionMenu";

const MobileMyEvaluationsList: React.FC<MyEvaluationsListProps> = ({
  myEvaluations,
}) => {
  const { isMenuOpen, handleToggleMenu } = useEvaluationOptionsMenu();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [myEvaluations]);

  return (
    <BaseList
      items={myEvaluations}
      renderItem={(evaluation) => (
        <MobileMyEvaluationListCard
          key={evaluation.id}
          evaluation={evaluation}
          isMenuOpen={isMenuOpen}
          onToggleMenu={() => handleToggleMenu(evaluation.id)}
        />
      )}
      isEmpty={myEvaluations.length === 0}
      containerClassName={styles.evaluationsListContainer}
      listClassName={styles.myEvaluationsList}
      emptyComponent={<EmptyMyEvaluationFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"140px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileMyEvaluationsList;
