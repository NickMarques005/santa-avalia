import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileFormTemplateList.module.scss";
import EmptyFormTemplateFallback from "@/features/desktop/subfeatures/library/templates/pages/FormTemplatesPage/components/EmptyFormTemplateFallback";
import { MobileFormTemplateListProps } from "./types";
import { useFormTemplateOptionsMenu } from "../../hooks/useFormTemplateOptionsMenu";
import MobileFormTemplateListCard from "../MobileFormTemplateListCard";

const MobileFormTemplateList: React.FC<MobileFormTemplateListProps> = ({
  formTemplates,
}) => {
  const { isMenuOpen, selectedId, handleToggleMenu } =
    useFormTemplateOptionsMenu();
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

export default MobileFormTemplateList;
