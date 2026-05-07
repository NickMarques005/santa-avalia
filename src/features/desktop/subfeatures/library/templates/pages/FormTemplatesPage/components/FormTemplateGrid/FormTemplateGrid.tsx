import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import styles from "./FormTemplateGrid.module.scss";
import { useFormTemplateOptionsMenu } from "../../hooks/useFormTemplateOptionsMenu";
import { FormTemplateGridProps } from "./types";
import EmptyFormTemplateFallback from "../EmptyFormTemplateFallback";
import FormTemplateGridCard from "@/shared/components/display/card/form/FormTemplateGridCard";

const FormTemplateGrid: React.FC<FormTemplateGridProps> = ({
  formTemplates,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedId, isMenuOpen, handleToggleMenu } =
    useFormTemplateOptionsMenu();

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

export default FormTemplateGrid;
