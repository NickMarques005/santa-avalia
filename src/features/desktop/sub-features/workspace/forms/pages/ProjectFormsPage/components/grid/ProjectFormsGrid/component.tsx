// src/features/desktop/sub-features/project-forms/components/ProjectFormsGrid.tsx
import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import styles from "./ProjectFormsGrid.module.scss";
import { ProjectFormsGridProps } from "./types";
import ProjectFormsGridCard from "../../../../../../../../../../shared/components/card/form/ProjectFormsGridCard";
import EmptyProjectFormsFallback from "../../../../GeneralFormsPage/components/fallback/EmptyProjectFormsFallback";
import { useProjectFormsOptionsMenu } from "../../../../GeneralFormsPage/hooks/useProjectFormsOptionsMenu";

const ProjectFormsGrid: React.FC<ProjectFormsGridProps> = ({ projectForms }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedId, isMenuOpen, handleToggleMenu } = useProjectFormsOptionsMenu();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [projectForms]);

  return (
    <BaseGrid
      items={projectForms}
      renderCard={(form) => (
        <ProjectFormsGridCard
          key={form.id}
          form={form}
          className={styles.card}
          onToggleMenu={() => handleToggleMenu(form.id)}
          isMenuOpen={isMenuOpen && selectedId === form.id}
        />
      )}
      isEmpty={projectForms.length === 0}
      emptyComponent={<EmptyProjectFormsFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={320}
      gap={20}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={20}
          cardMinWidth={320}
          cardHeight="400px"
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default ProjectFormsGrid;