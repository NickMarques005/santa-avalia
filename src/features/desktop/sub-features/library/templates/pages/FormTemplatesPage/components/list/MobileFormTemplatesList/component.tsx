import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/list/BaseList";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import styles from "./MobileFormTemplatesList.module.scss";
import EmptyFormTemplateFallback from "@/features/desktop/sub-features/library/templates/pages/FormTemplatesPage/components/fallback/EmptyFormTemplateFallback";
import MobileFormTemplateListCard from "../../cards/MobileFormTemplateListCard";
import { MobileFormTemplateListProps } from "./types";
import { useFormTemplateOptionsMenu } from "../../../hooks/useFormTemplateOptionsMenu";

const MobileFormTemplatesList: React.FC<MobileFormTemplateListProps> = ({ formTemplates }) => {
  const { isMenuOpen, selectedId, handleToggleMenu } = useFormTemplateOptionsMenu();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [formTemplates]);

  return (
    <BaseList
      items={formTemplates}
      renderItem={(template) => (
        <MobileFormTemplateListCard
          key={template.id}
          formTemplate={template}
          isMenuOpen={isMenuOpen && selectedId === template.id}
          onToggleMenu={() => handleToggleMenu(template.id)}
        />
      )}
      isEmpty={formTemplates.length === 0}
      containerClassName={styles.container}
      listClassName={styles.list}
      emptyComponent={<EmptyFormTemplateFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"110px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileFormTemplatesList;