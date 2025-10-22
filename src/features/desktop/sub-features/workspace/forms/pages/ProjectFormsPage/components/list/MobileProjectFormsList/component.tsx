import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/list/BaseList";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import styles from "./MobileProjectFormsList.module.scss";
import EmptyMyFormsFallback from "../../../../GeneralFormsPage/components/fallback/EmptyMyFormsFallback";
import { MobileProjectFormsListProps } from "./types";
import { useMyFormsOptionsMenu } from "../../../../GeneralFormsPage/hooks/useMyFormsOptionsMenu";
import MobileProjectFormsListCard from "../../../../../../../../../../shared/components/card/form/MobileProjectFormsListCard";

const MobileProjectFormsList: React.FC<MobileProjectFormsListProps> = ({ projectForms }) => {
  const { isMenuOpen, selectedId, handleToggleMenu } = useMyFormsOptionsMenu();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, [projectForms]);

  return (
    <BaseList
      items={projectForms}
      renderItem={(form) => (
        <MobileProjectFormsListCard
          key={form.id}
          form={form}
          isMenuOpen={isMenuOpen && selectedId === form.id}
          onToggleMenu={() => handleToggleMenu(form.id)}
        />
      )}
      isEmpty={projectForms.length === 0}
      containerClassName={styles.container}
      listClassName={styles.list}
      emptyComponent={<EmptyMyFormsFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"120px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileProjectFormsList;