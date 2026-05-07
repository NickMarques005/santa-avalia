import React, { useEffect, useState } from "react";
import styles from "./CurrentEventLiveProjectsPage.module.scss";
import { mockFetchLiveEventProjects } from "@/shared/mocks/liveEventProjectsMockData";
import type { Project } from "@/shared/types/features/project/project.types";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import DefaultProjectGridCard from "@/shared/components/display/card/project/DefaultProjectGridCard";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { useCurrentEventLive } from "@/features/events/contexts/CurrentLiveEventContext/useCurrentEventLive";

const CurrentEventLiveProjectsPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!event) return;

    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const result = await mockFetchLiveEventProjects(event.id, {
          page: 1,
          pageSize: 20,
        });
        setProjects(result.items);
      } catch (error) {
        console.error("Erro ao carregar projetos:", error);
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, [event]);

  const handleOpenProject = (projectId: string) => {
    console.log("Abrir projeto:", projectId);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Projetos do Evento</h2>
        <p className={styles.subtitle}>
          Visualize e avalie os projetos participantes
        </p>
      </div>

      <BaseGrid
        items={projects || []}
        renderCard={(proj) => (
          <DefaultProjectGridCard
            key={proj.id}
            project={proj}
            disciplines={proj.compactDisciplines || []}
            evaluationsCount={proj.evaluationIds?.length || 0}
            className={styles.projectCard}
            onClick={() => handleOpenProject(proj.id)}
          />
        )}
        isEmpty={!projects || projects.length === 0}
        emptyComponent={
          <EmptyStateFallback
            title="Nenhum projeto encontrado"
            description="Ainda não há projetos cadastrados neste evento."
            illustrationSrc={
              images.state_images.illustrations.small_calendar_empty
            }
            size="small"
            showCircularBackground={true}
            centered={true}
          />
        }
        initialLoading={isLoading}
        className={styles.projectsGrid}
        minCardWidth={300}
        gap={12}
        initialLoadingComponent={
          <SkeletonCardGrid
            gridGap={12}
            cardMinWidth={300}
            cardHeight="394px"
            gridClassName={styles.projectsGrid}
          />
        }
      />
    </div>
  );
};

export default CurrentEventLiveProjectsPage;
