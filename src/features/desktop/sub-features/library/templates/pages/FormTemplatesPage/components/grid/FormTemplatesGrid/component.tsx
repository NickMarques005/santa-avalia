// src/features/desktop/sub-features/form-templates/components/FormTemplatesGrid.tsx
import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import EmptyFormTemplateFallback from "../../fallback/EmptyFormTemplateFallback";
import styles from "./FormTemplatesGrid.module.scss";
import { useFormTemplateOptionsMenu } from "../../../hooks/useFormTemplateOptionsMenu";
import FormTemplateGridCard from "../../cards/FormTemplateGridCard/component";
import { FormTemplatesGridProps } from "./types";

const FormTemplatesGrid: React.FC<FormTemplatesGridProps> = ({ formTemplates }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedId, isMenuOpen, handleToggleMenu } = useFormTemplateOptionsMenu();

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
          onToggleMenu={() => handleToggleMenu(template.id)}
          isMenuOpen={isMenuOpen && selectedId === template.id}
        />
      )}
      isEmpty={formTemplates.length === 0}
      emptyComponent={<EmptyFormTemplateFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={320}
      gap={20}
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

export default FormTemplatesGrid;