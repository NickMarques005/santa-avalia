import React from "react";
import { TbFolderPlus } from "react-icons/tb";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import { presentationTimerMinutes, timerStartBlockedReason } from "@/features/presentations/helpers/presentationTimer";
import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";
import PresentationTimerBadge from "@/features/presentations/components/PresentationTimer/PresentationTimerBadge";
import styles from "./PresentationTimersSection.module.scss";

interface PresentationTimersSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
  canManage: boolean;
}

/**
 * Geral, com "Tempo por projeto": um cronômetro por projeto. No modo livre vários podem correr juntos (sala com
 * vários professores); no "um por vez", só o da vez inicia. Quem acessa a página participa — pode iniciar/pausar.
 */
const PresentationTimersSection: React.FC<PresentationTimersSectionProps> = ({ presentation, projects, canManage }) => {
  const minutes = presentationTimerMinutes(presentation);
  if (!minutes || projects.length === 0) return null;
  const isSequential = presentation.settings?.evaluation?.mode === "sequential";
  // No "um por vez", o da vez vem primeiro.
  const ordered = isSequential
    ? [...projects].sort((a, b) => Number(b.id === presentation.currentProjectId) - Number(a.id === presentation.currentProjectId))
    : projects;

  return (
    <CustomWrapper fullHeight={false}>
      <ContentSection
        title="Cronômetros"
        description={`${minutes} min por projeto. Clique no cronômetro para iniciar ou pausar; o tempo esgotado só avisa, a avaliação continua aberta.`}
      >
        <ul className={styles.list}>
          {ordered.map((project) => (
            <li key={project.id} className={styles.row}>
              <span className={styles.thumb}>
                {project.image?.url ? <img src={project.image.url} alt="" /> : <TbFolderPlus />}
              </span>
              <span className={styles.name}>{project.name}</span>
              <PresentationTimerBadge
                presentationId={presentation.id}
                project={project}
                durationMinutes={minutes}
                canControl
                canReset={canManage}
                startBlockedReason={timerStartBlockedReason(presentation, project.id)}
                compact
              />
            </li>
          ))}
        </ul>
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationTimersSection;
