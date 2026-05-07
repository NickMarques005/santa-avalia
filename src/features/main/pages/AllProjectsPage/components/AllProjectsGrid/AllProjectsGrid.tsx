import React from "react";
import styles from "./AllProjectsGrid.module.scss";
import { AllProjectsGridProps } from "./types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import PublicProjectCard from "@/shared/components/display/card/project/PublicProjectCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { projectViewPath } from "@/shared/constants/paths/main/publicProjectPaths";
import images from "@/shared/utils/ui/images/images";

const AllProjectsGrid: React.FC<AllProjectsGridProps> = ({
  projects,
  isLoading = false,
  currentPage,
  totalPages,
  onPageChange,
  isSearchActive = false,
}) => {
  const emptyComponent = isSearchActive ? (
    <EmptyStateFallback
      title="Nenhum resultado encontrado"
      description="Tente ajustar a busca ou os filtros para encontrar projetos."
      illustrationSrc={images.state_images.illustrations.large_not_found}
      illustrationAlt="Nenhum resultado encontrado"
      size="medium"
      showCircularBackground
      centered
    />
  ) : (
    <EmptyStateFallback
      title="Nenhum projeto encontrado"
      description="Não há projetos para os filtros selecionados."
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      illustrationAlt="Nenhum projeto encontrado"
      size="medium"
      showCircularBackground
      centered
    />
  );

  return (
    <div className={styles.gridWrapper}>
      <BaseGrid
        items={projects}
        renderCard={(project, index) => (
          <PublicProjectCard
            key={project.id ?? index}
            project={project}
            to={projectViewPath(project.name, project.id)}
          />
        )}
        initialLoading={isLoading}
        isEmpty={projects.length === 0}
        emptyComponent={emptyComponent}
        minCardWidth={220}
        gap={12}
        maxColumns={4}
        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={12}
            cardMinWidth={220}
            gridClassName={styles.grid}
          />
        }
        className={styles.grid}
        wrapperClassName={styles.gridWrapperInner}
        usePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        paginationSize="md"
        paginationMaxVisiblePages={8}
        paginationShowFirstLast
      />
    </div>
  );
};

export default AllProjectsGrid;