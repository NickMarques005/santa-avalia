import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileDisciplineTemplatesList.module.scss";
import { useDisciplineTemplateOptionsMenu } from "../../hooks/useDisciplineTemplateOptionsMenu";
import { MobileDisciplineTemplatesListProps } from "./types";
import MobileDisciplineTemplateListCard from "../MobileDisciplineTemplateListCard";
import EmptyDisciplineTemplateFallback from "../EmptyDisciplineTemplateFallback";

const MobileDisciplineTemplatesList: React.FC<
  MobileDisciplineTemplatesListProps
> = ({ disciplineTemplates }) => {
  const { isMenuOpen, selectedId, handleToggleMenu } =
    useDisciplineTemplateOptionsMenu();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [disciplineTemplates]);

  return (
    <BaseList
      items={disciplineTemplates}
      renderItem={(template) => (
        <MobileDisciplineTemplateListCard
          key={template.id}
          disciplineTemplate={template}
          isMenuOpen={isMenuOpen && selectedId === template.id}
          onToggleMenu={() => handleToggleMenu(template.id)}
        />
      )}
      isEmpty={disciplineTemplates.length === 0}
      containerClassName={styles.container}
      listClassName={styles.list}
      emptyComponent={<EmptyDisciplineTemplateFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileDisciplineTemplatesList;
