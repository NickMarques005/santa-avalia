import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import styles from "./FormTemplateGrid.module.scss";
import { FormTemplateGridProps } from "./types";
import EmptyFormTemplateFallback from "../EmptyFormTemplateFallback";
import FormTemplateGridCard from "@/features/form/components/_cards/FormTemplateGridCard";
import { manageFormTemplatesDropdownOptions } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";

const FormTemplateGrid: React.FC<FormTemplateGridProps> = ({
  formTemplates,
  onMenuAction,
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [formTemplates]);

  return (
    <BaseGrid
      items={formTemplates}
      renderCard={(template) => (
        <FormTemplateGridCard
          key={template.id}
          formTemplate={template}
          className={styles.card}
          onOpen={() => {}}
          actions={manageFormTemplatesDropdownOptions}
          onSelectAction={(value) => onMenuAction(value as never, template)}
        />
      )}
      isEmpty={formTemplates.length === 0}
      emptyComponent={<EmptyFormTemplateFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={240}
      gap={16}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={16}
          cardMinWidth={240}
          cardHeight="320px"
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default FormTemplateGrid;
