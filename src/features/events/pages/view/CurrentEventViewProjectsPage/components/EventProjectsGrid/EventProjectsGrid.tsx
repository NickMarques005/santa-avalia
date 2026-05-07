import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import type { Project } from "@/shared/types/features/project/project.types";
import styles from "./EventProjectsGrid.module.scss";
import { EventProjectsGridProps } from "./types";
import DefaultProjectGridCard from "@/shared/components/display/card/project/DefaultProjectGridCard";
import EventProjectsFallback from "../EventProjectsFallback";

const EventProjectsGrid: React.FC<EventProjectsGridProps> = ({ projects, initialLoading = true, onOpenProject }) => {
  const [isLoading, setIsLoading] = useState<boolean>(initialLoading);

  useEffect(() => {
      const timer = setTimeout(() => setIsLoading(false), 2000);
      return () => clearTimeout(timer);
    }, [projects]);

  const mapToProjectCard = (p: Project) => {
    return {
      id: p.id,
      name: p.name,
      description: p.description,
      status: p.status,
      image: p.image,
      groupMembers: p.groupMembers || [],
      formIds: p.formIds || [],
      evaluationIds: p.evaluationIds || [],
      totalGrade: p.totalGrade,
      compactDisciplines: p.compactDisciplines || []
    } as Project;
  };

  return (
    <BaseGrid
      items={projects || []}
      renderCard={(proj) => {
        const cardProject = mapToProjectCard(proj);
        return (
          <DefaultProjectGridCard
            key={proj.id}
            project={cardProject}
            disciplines={cardProject.compactDisciplines}
            evaluationsCount={cardProject.evaluationIds && cardProject.evaluationIds.length || 0}
            className={styles.projectCard}
            onClick={() => onOpenProject?.(proj.id)}
          />
        );
      }}
      isEmpty={!projects || projects.length === 0}
      emptyComponent={<EventProjectsFallback />}
      initialLoading={isLoading}
      className={styles.projectsGrid}
      minCardWidth={300}
      gap={8}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={8}
          cardMinWidth={280}
          cardHeight="394px"
          gridClassName={styles.projectsGrid}
        />
      }
    />
  );
};

export default EventProjectsGrid;