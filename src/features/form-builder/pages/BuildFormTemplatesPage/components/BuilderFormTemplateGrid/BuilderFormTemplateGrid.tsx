import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import styles from "./BuilderFormTemplateGrid.module.scss";
import { useFormTemplateOptionsMenu } from "../../hooks/useFormTemplateOptionsMenu";
import FormTemplateGridCard from "@/shared/components/display/card/form/FormTemplateGridCard";
import { BuilderFormTemplateGridProps } from "./types";
import EmptyBuilderFormTemplateFallback from "../EmptyBuilderFormTemplateFallback";

const BuilderFormTemplateGrid: React.FC<BuilderFormTemplateGridProps> = ({
  formTemplates,
  initialLoading,
}) => {
  const { selectedId, isMenuOpen, handleToggleMenu } =
    useFormTemplateOptionsMenu();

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
      emptyComponent={<EmptyBuilderFormTemplateFallback />}
      initialLoading={initialLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={280}
      gap={20}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={20}
          cardMinWidth={280}
          cardHeight="420px"
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default BuilderFormTemplateGrid;
