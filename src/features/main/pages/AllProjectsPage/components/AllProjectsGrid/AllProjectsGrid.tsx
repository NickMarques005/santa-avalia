import React from "react";
import clsx from "clsx";
import styles from "./AllProjectsGrid.module.scss";
import { AllProjectsGridProps } from "./types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import PublicProjectCard from "@/features/projects/components/_cards/PublicProjectCard";
import SkeletonPublicProjectCard from "@/shared/components/feedback/skeleton/card/SkeletonPublicProjectCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import images from "@/shared/utils/ui/images/images";

const AllProjectsGrid: React.FC<AllProjectsGridProps> = ({
  projects,
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  onRetry,
  currentPage,
  totalPages,
  onPageChange,
  isSearchActive = false,
}) => {
  // Falha sem nada para mostrar (se a lista anterior segue na tela, ela continua visível).
  if (isError && projects.length === 0 && !isLoading) {
    return (
      <div className={styles.gridWrapper}>
        <PublicRequestErrorState
          error={error}
          subject="os projetos"
          onRetry={() => onRetry?.()}
          isRetrying={isFetching}
        />
      </div>
    );
  }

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
      description="Ainda não há projetos publicados."
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      illustrationAlt="Nenhum projeto encontrado"
      size="medium"
      showCircularBackground
      centered
    />
  );

  return (
    <div className={clsx(styles.gridWrapper, isFetching && !isLoading && styles.fetching)}>
      <BaseGrid
        items={projects}
        renderCard={(project, index) => (
          <PublicProjectCard
            key={project.id ?? index}
            project={project}
            to={projectViewPath(project.slug)}
          />
        )}
        initialLoading={isLoading}
        reloadLoading={isFetching && !isLoading}
        isEmpty={projects.length === 0}
        emptyComponent={emptyComponent}
        minCardWidth={220}
        gap={12}
        maxColumns={4}
        skeletonCard={<SkeletonPublicProjectCard />}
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
