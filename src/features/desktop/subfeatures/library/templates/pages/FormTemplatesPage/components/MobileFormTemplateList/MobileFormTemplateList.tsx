import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileFormTemplateList.module.scss";
import EmptyFormTemplateFallback from "@/features/desktop/subfeatures/library/templates/pages/FormTemplatesPage/components/EmptyFormTemplateFallback";
import { MobileFormTemplateListProps } from "./types";
import MobileFormTemplateListCard from "@/features/templates/components/MobileFormTemplateListCard";
import { manageFormTemplatesDropdownOptions } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";

const MobileFormTemplateList: React.FC<MobileFormTemplateListProps> = ({
  formTemplates,
  onMenuAction,
}) => {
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
          onMenuAction={onMenuAction}
          actions={manageFormTemplatesDropdownOptions}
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
