import React from "react";
import SnapCarousel from "@/shared/components/media/slider/SnapCarousel";
import type { CalendarSessionProject } from "../../../../types";
import ProjectSlide from "../ProjectSlide/ProjectSlide";
import SessionSection from "../SessionSection/SessionSection";
import styles from "./SessionProjectsSection.module.scss";

interface SessionProjectsSectionProps {
  projects: CalendarSessionProject[];
  isLoading: boolean;
  canManageResources: boolean;
  onOpenProject: (projectId: string) => void;
  onAssignProjects: () => void;
}

const SessionProjectsSection: React.FC<SessionProjectsSectionProps> = ({
  projects,
  isLoading,
  canManageResources,
  onOpenProject,
  onAssignProjects,
}) => (
  <SessionSection
    isLoading={isLoading}
    isEmpty={projects.length === 0}
    emptyTitle="Projetos (0)"
    emptyContent={
      <>
        <span>Nenhum projeto designado a esta sessão</span>
        {canManageResources && (
          <button
            type="button"
            className={styles.link}
            onClick={onAssignProjects}
          >
            Designar projetos
          </button>
        )}
      </>
    }
  >
    <SnapCarousel
      label="Projetos da sessão"
      title={`Projetos (${projects.length})`}
      perView={1}
      showCounter
      showDots
    >
      {projects.map((project) => (
        <ProjectSlide key={project.id} project={project} onOpen={onOpenProject} />
      ))}
    </SnapCarousel>
  </SessionSection>
);

export default SessionProjectsSection;
