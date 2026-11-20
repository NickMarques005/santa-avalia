import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import SkeletonFormTemplateGridCard from "@/shared/components/feedback/skeleton/card/form/SkeletonFormTemplateGridCard";
import styles from "./BuilderFormTemplateGrid.module.scss";
import FormTemplateGridCard from "@/features/form/components/_cards/FormTemplateGridCard";
import { BuilderFormTemplateGridProps } from "./types";
import EmptyBuilderFormTemplateFallback from "../EmptyBuilderFormTemplateFallback";

const BuilderFormTemplateGrid: React.FC<BuilderFormTemplateGridProps> = ({
  formTemplates,
  initialLoading,
  onUseTemplate,
  hasMore,
  isLoadingMore,
  onLoadMore,
  emptyComponent,
}) => {
  return (
    <BaseGrid
      items={formTemplates}
      renderCard={(template) => (
        <FormTemplateGridCard
          key={template.id}
          formTemplate={template}
          className={styles.card}
          onOpen={() => onUseTemplate(template)}
        />
      )}
      isEmpty={formTemplates.length === 0}
      emptyComponent={emptyComponent ?? <EmptyBuilderFormTemplateFallback />}
      loadMore={onLoadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      paginatedSkeletonItem={<SkeletonFormTemplateGridCard />}
      paginatedSkeletonRows={1}
      initialLoading={initialLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={280}
      gap={20}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={20}
          cardMinWidth={280}
          SkeletonRenderer={<SkeletonFormTemplateGridCard />}
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default BuilderFormTemplateGrid;
