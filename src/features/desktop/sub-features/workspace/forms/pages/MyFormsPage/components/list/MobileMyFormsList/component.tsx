import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/list/BaseList";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import styles from "./MobileMyFormsList.module.scss";
import EmptyMyFormsFallback from "../../../../GeneralFormsPage/components/fallback/EmptyMyFormsFallback";
import { MyFormsListProps } from "./types";
import { useMyFormsOptionsMenu } from "../../../../GeneralFormsPage/hooks/useMyFormsOptionsMenu";
import MobileMyFormsListCard from "../../cards/MobileMyFormsListCard";

const MobileMyFormsList: React.FC<MyFormsListProps> = ({ myForms }) => {
  const { isMenuOpen, selectedId, handleToggleMenu } = useMyFormsOptionsMenu();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, [myForms]);

  return (
    <BaseList
      items={myForms}
      renderItem={(form) => (
        <MobileMyFormsListCard
          key={form.id}
          form={form}
          isMenuOpen={isMenuOpen && selectedId === form.id}
          onToggleMenu={() => handleToggleMenu(form.id)}
        />
      )}
      isEmpty={myForms.length === 0}
      containerClassName={styles.container}
      listClassName={styles.list}
      emptyComponent={<EmptyMyFormsFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"110px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileMyFormsList;