// src/features/desktop/sub-features/my-forms/components/MyFormsGrid.tsx
import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import styles from "./MyFormsGrid.module.scss";
import EmptyMyFormsFallback from "../../../../GeneralFormsPage/components/fallback/EmptyMyFormsFallback";
import { useMyFormsOptionsMenu } from "../../../../GeneralFormsPage/hooks/useMyFormsOptionsMenu";

import { MyFormsGridProps } from "./types";
import DefaultFormGridCard from "@/shared/components/card/form/DefaultFormGridCard";

const MyFormsGrid: React.FC<MyFormsGridProps> = ({ myForms }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedId, isMenuOpen, handleToggleMenu } = useMyFormsOptionsMenu();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700); // loading curto pra mock
    return () => clearTimeout(timer);
  }, [myForms]);

  return (
    <BaseGrid
      items={myForms}
      renderCard={(form) => (
        <DefaultFormGridCard
          key={form.id}
          form={form}
          className={styles.card}
          onToggleMenu={() => handleToggleMenu(form.id)}
          isMenuOpen={isMenuOpen && selectedId === form.id}
        />
      )}
      isEmpty={myForms.length === 0}
      emptyComponent={<EmptyMyFormsFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={320}
      gap={8}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={20}
          cardMinWidth={320}
          cardHeight="380px"
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default MyFormsGrid;